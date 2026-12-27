// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

interface ITicketVerifier {
    function verify(bytes calldata proof, bytes32[] calldata publicInputs) external returns (bool);
}

interface ITicketToken {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

/// @title SealedTickets (EXPERIMENTAL, UNAUDITED, testnet only)
/// @notice Equal tickets: buy with one wallet, later join with a ZK proof that does not say which ticket is yours.
/// @dev Trust assumption: the creator posts the Merkle root (Pedersen hashing is too costly to do here). Anyone can
///      rebuild it from the Deposited events and must check it, because a false root lets the creator add fake tickets.
///      A ticket that never joins is not refunded once the root is posted: a refund would reveal which one it was.
contract SealedTickets {
    uint256 public constant MAX_TICKETS = 256; // depth 8 circuit
    uint256 public constant ROOT_WINDOW = 1 days;
    uint256 public constant MIN_WINDOW = 1 hours;
    // BN254 scalar field: a value and value + FIELD are the same number inside the proof
    uint256 public constant FIELD = 21888242871839275222246405745257275088548364400416034343698204186575808495617;

    ITicketVerifier public immutable verifier;
    ITicketToken public immutable token;
    address public immutable creator;
    uint256 public immutable supply; // token base units
    uint256 public immutable price; // wei per ticket
    uint256 public immutable depositEnd;
    uint256 public immutable joinWindow;
    bytes32 public immutable launchId; // fits the proof's field

    bool public funded;
    bytes32 public root;
    uint256 public joinEnd;
    uint256 public ticketCount;
    uint256 public joinCount;

    mapping(uint256 => address) public depositor;
    mapping(uint256 => bytes32) public leafAt; // lets anyone rebuild the root
    mapping(bytes32 => bool) public leafUsed;
    mapping(bytes32 => bool) public nullifierUsed;
    mapping(address => uint256) public joined;

    event Deposited(uint256 indexed index, bytes32 leaf);
    event RootPosted(bytes32 root, uint256 joinEnd);
    event Joined(address indexed recipient, bytes32 nullifierHash);

    error BadParams(); error NotCreator(); error WrongPhase(); error WrongPayment(); error LeafUsed();
    error Full(); error NullifierUsed(); error BadProof(); error Nothing(); error TransferFailed();

    constructor(ITicketVerifier v, ITicketToken t, uint256 supply_, uint256 price_, uint256 depositEnd_, uint256 joinWindow_) {
        if (supply_ == 0 || price_ == 0 || depositEnd_ < block.timestamp + MIN_WINDOW || joinWindow_ < MIN_WINDOW) {
            revert BadParams();
        }
        verifier = v; token = t; creator = msg.sender;
        supply = supply_; price = price_; depositEnd = depositEnd_; joinWindow = joinWindow_;
        launchId = bytes32(uint256(keccak256(abi.encode(block.chainid, address(this)))) >> 8);
    }

    function fund() external {
        if (msg.sender != creator) revert NotCreator();
        if (funded) revert WrongPhase();
        funded = true;
        if (!token.transferFrom(msg.sender, address(this), supply)) revert TransferFailed();
    }

    function deposit(bytes32 leaf) external payable {
        if (!funded || block.timestamp >= depositEnd) revert WrongPhase();
        if (msg.value != price) revert WrongPayment();
        if (leafUsed[leaf]) revert LeafUsed();
        if (ticketCount == MAX_TICKETS) revert Full();
        leafUsed[leaf] = true;
        depositor[ticketCount] = msg.sender;
        leafAt[ticketCount] = leaf;
        emit Deposited(ticketCount++, leaf);
    }

    function postRoot(bytes32 r) external {
        if (msg.sender != creator) revert NotCreator();
        if (block.timestamp < depositEnd || block.timestamp >= depositEnd + ROOT_WINDOW) revert WrongPhase();
        if (root != bytes32(0) || r == bytes32(0)) revert WrongPhase();
        if (uint256(r) >= FIELD) revert BadParams();
        root = r;
        joinEnd = block.timestamp + joinWindow;
        emit RootPosted(r, joinEnd);
    }

    /// @notice Anyone may send this (for example a relayer). The proof is bound to `recipient`.
    function join(bytes calldata proof, bytes32 nullifierHash, address recipient) external {
        if (root == bytes32(0) || block.timestamp >= joinEnd) revert WrongPhase();
        // without this a ticket could be used again as nullifierHash + FIELD
        if (uint256(nullifierHash) >= FIELD || recipient == address(0)) revert BadParams();
        if (nullifierUsed[nullifierHash]) revert NullifierUsed();
        nullifierUsed[nullifierHash] = true;
        bytes32[] memory inputs = new bytes32[](4);
        inputs[0] = root;
        inputs[1] = nullifierHash;
        inputs[2] = launchId;
        inputs[3] = bytes32(uint256(uint160(recipient)));
        if (!verifier.verify(proof, inputs)) revert BadProof();
        joined[recipient]++;
        joinCount++;
        emit Joined(recipient, nullifierHash);
    }

    /// @notice Supply is split equally between joined tickets.
    function claim(address recipient) external {
        if (root == bytes32(0) || block.timestamp < joinEnd) revert WrongPhase();
        uint256 n = joined[recipient];
        if (n == 0) revert Nothing();
        joined[recipient] = 0;
        if (!token.transfer(recipient, supply * n / joinCount)) revert TransferFailed();
    }

    /// @notice If the creator never posts a root, every depositor gets the ticket price back.
    function refund(uint256 index) external {
        if (root != bytes32(0) || block.timestamp < depositEnd + ROOT_WINDOW) revert WrongPhase();
        address to = depositor[index];
        if (to == address(0)) revert Nothing();
        delete depositor[index];
        _send(to, price);
    }

    function withdraw() external {
        if (msg.sender != creator) revert NotCreator();
        if (root == bytes32(0) || block.timestamp < joinEnd) revert WrongPhase();
        _send(creator, address(this).balance);
    }

    /// @notice Takes the tokens back only if nobody can ever claim them.
    function recoverTokens() external {
        if (msg.sender != creator) revert NotCreator();
        bool noRoot = root == bytes32(0) && block.timestamp >= depositEnd + ROOT_WINDOW;
        bool nobody = root != bytes32(0) && block.timestamp >= joinEnd && joinCount == 0;
        if (!funded || !(noRoot || nobody)) revert WrongPhase();
        if (!token.transfer(creator, supply)) revert TransferFailed();
    }

    function _send(address to, uint256 amount) private {
        (bool ok, ) = to.call{value: amount}("");
        if (!ok) revert TransferFailed();
    }
}
