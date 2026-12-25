// EXPERIMENTAL. Not used by the app or the contracts.
// Proves: I know (amount, salt) behind `commitment`, and 1 <= amount <= max_bid.
fn main(amount: u64, salt: Field, commitment: pub Field, max_bid: pub u64, context: pub Field) {
    assert(amount >= 1);
    assert(amount <= max_bid);
    assert(commit(context, amount, salt) == commitment);
}

fn commit(context: Field, amount: u64, salt: Field) -> Field {
    std::hash::pedersen_hash([context, amount as Field, salt])
}

#[test]
fn test_valid_bid() {
    main(500, 123, commit(1, 500, 123), 800, 1);
}

#[test(should_fail)]
fn test_above_max() {
    main(801, 123, commit(1, 801, 123), 800, 1);
}

#[test(should_fail)]
fn test_zero() {
    main(0, 123, commit(1, 0, 123), 800, 1);
}

#[test(should_fail)]
fn test_wrong_amount() {
    main(501, 123, commit(1, 500, 123), 800, 1);
}
