---
caseId: payment-timeouts
locale: en
slug: payment-timeouts
status: published
order: 1
title: Did the payment go through?
category: Payment integration
summary: A payment request times out. What can the application tell the person about to press Pay again?
tech: [ASP.NET Core, PostgreSQL, REST, SOAP]
---

## One click, two possible outcomes

A person submits a payment. The application waits until its timeout expires.
The request may have stopped before the provider processed it. The provider
may also have completed the payment and lost the reply on its way back.
In both cases, the person sees no confirmation. In the second case,
pressing Pay again risks a second charge.

## My contribution

I built a .NET integration service for creating charges, taking payments,
checking transactions and handling cancellations. I worked on transaction
tracking and idempotency across REST and SOAP integrations. The challenge
was keeping track of the original payment when a caller repeated a request
after an ambiguous response.

## What counts as a repeat?

Imagine two payments of the same amount. They might settle two different
bills. Matching the amounts alone would collapse a legitimate second
payment. In this example I give each payment its own reference and keep
that reference through a retry. Now I can ask about the original operation
without confusing it with a new instruction.

## The cost of waiting

For the example below, I would show “Checking payment” while the result is
uncertain. A status inquiry adds another round trip and the user may have
to wait. The benefit is that a slow reply does not turn into a second
payment request. An inconclusive inquiry still leaves the outcome open.

## How I would test it

I would let a test provider record the payment, then drop its reply. I would
repeat the original request while the inquiry was pending and deliver the
first reply late. I would count the payments recorded by the provider and
compare the final status shown to the caller. Counting HTTP requests alone
would miss a duplicate charge.
