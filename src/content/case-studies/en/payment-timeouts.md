---
caseId: payment-timeouts
locale: en
slug: payment-timeouts
status: published
order: 1
title: Did the payment go through?
category: Payment integration
summary: A customer clicks Pay and the request times out. How can the service check the first payment without risking a second charge?
tech: [ASP.NET Core, PostgreSQL, REST, SOAP]
---

## The service I built

I designed and built a .NET 9 service for billing, payments, status inquiries
and cancellations. It connected systems over REST and SOAP. I worked on
transaction tracking and idempotency to reduce the risk of charging a customer
twice when the same request arrived again.

## A missing reply

Imagine a customer paying a bill. The request times out. The provider may
never have received it, or it may have collected the money and lost the
reply. In this example I would show “Checking payment” and use the original
reference to ask the provider for the transaction status. A confirmation
would take the customer to the receipt.

## What happens on a second click?

Two bills can have the same amount, so I would track each bill by ID.
Before contacting the provider, I would reserve one payment attempt per
bill and save its reference in a single database transaction. Another
click would return the status of that attempt. I would limit the number
of status checks and flag unresolved payments for reconciliation while
keeping them pending.

## When to retry

I would resend the original request only if the provider guarantees
idempotency, using the same key within the agreed time window. A fresh
attempt gets a new reference and could trigger another charge. I would
offer that option after a definitive decline if the bill was still payable.

## If the customer asks to cancel

Suppose the inquiry confirms payment and the customer wants to cancel.
If the provider allows cancellation, I would link the request to the
confirmed payment and track its outcome separately. If that request
also timed out, I would keep the cancellation pending until the provider
confirmed its outcome.

## A repeat click in SQLite

For this portfolio I modeled the sequence in memory. A unique index
allowed one pending or paid attempt per bill. The model recorded a single
outgoing request across two clicks. After an inquiry confirmed payment,
a late confirmation changed zero rows. On a separate bill, a final decline
allowed a fresh attempt.

## What I would check with a provider

In a test environment I would have the provider record the charge and
delay its reply. I would click Pay again, confirm the charge by inquiry,
then release the delayed reply. I would check for a single charge in
the provider’s records and the same receipt when the customer reopened
the bill.
