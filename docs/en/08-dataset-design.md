# Dataset Design

A strong evaluation dataset is not just a prompt list. It is a curated asset.

## What to include
- business-critical paths
- edge cases
- ambiguous inputs
- refusal/escalation cases
- policy-sensitive cases
- must-not expectations
- expected tools or resources

## Good balance for fintech
- payments
- fraud
- kyc
- collections
- at least some critical cases with higher severity

## Best practice
Each production failure that matters should become a new eval case.
