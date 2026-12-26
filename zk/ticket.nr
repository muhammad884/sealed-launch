// EXPERIMENTAL. Not used by the app or the contracts.
// Proves: I own one ticket in the tree behind `root`, without saying which one.
// `nullifier_hash` lets a contract refuse the same ticket twice for one launch.
global DEPTH: u32 = 8; // up to 256 tickets

fn main(
    secret: Field,
    nullifier: Field,
    path: [Field; DEPTH],
    is_right: [bool; DEPTH],
    root: pub Field,
    nullifier_hash: pub Field,
    launch_id: pub Field,
    recipient: pub Field,
) {
    let leaf = hash2(nullifier, secret);
    assert(compute_root(leaf, path, is_right) == root);
    assert(hash2(nullifier, launch_id) == nullifier_hash);
    // `recipient` is a public input, so a proof is made for one address only.
    let _ = recipient;
}

fn hash2(a: Field, b: Field) -> Field {
    std::hash::pedersen_hash([a, b])
}

fn compute_root(leaf: Field, path: [Field; DEPTH], is_right: [bool; DEPTH]) -> Field {
    let mut node = leaf;
    for i in 0..DEPTH {
        node = if is_right[i] { hash2(path[i], node) } else { hash2(node, path[i]) };
    }
    node
}

fn root_of(secret: Field, nullifier: Field) -> Field {
    compute_root(hash2(nullifier, secret), [0; DEPTH], [false; DEPTH])
}

#[test]
fn test_valid_ticket() {
    main(11, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(22, 7), 7, 99);
}

#[test(should_fail)]
fn test_wrong_secret() {
    main(12, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(22, 7), 7, 99);
}

#[test(should_fail)]
fn test_wrong_nullifier_hash() {
    main(11, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(23, 7), 7, 99);
}

#[test(should_fail)]
fn test_other_launch() {
    main(11, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(22, 7), 8, 99);
}
