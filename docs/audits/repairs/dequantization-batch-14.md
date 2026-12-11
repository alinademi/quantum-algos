# Batch 14 correction: dequantization (#438)

Pinned original main: 53617f0e5751bc717311773f355cad38493e850a. See original audit issue and batch #410 for independent derivation.

Require normalized low-rank system and a right-hand side in its column space before the efficient sampling bound. Distinguish zero solutions and input access.

Review-only candidate; no certification or coverage promotion. Reproduce and review this correction against the pinned audit ledger.
