---
caseId: payment-timeouts
locale: en
slug: payment-timeouts
status: published
order: 1
title: Did the payment go through?
category: Payment integration
summary: A customer presses Pay and gets no confirmation. Should the application offer another attempt or check the first one?
tech: [ASP.NET Core, PostgreSQL, REST, SOAP]
---

## The reply never arrives

A customer pays a bill. The request times out. The provider might never
have seen it, or it might have collected the money and lost the reply.
The screen looks the same in both cases. A second payment could charge the
customer twice.

## My contribution

I built a .NET 9 service for billing, payment, transaction inquiries and
cancellations. I worked on tracking payments and handling repeat requests
across REST and SOAP integrations. The difficult part was deciding how to
respond while a provider’s answer was still uncertain.

## My proposed rule for retries

Two bills can have the same amount. I would identify each bill separately
and allow only one pending payment per bill. Before contacting the provider,
I would reserve that attempt and store its reference in a single database
transaction. A second click would return the pending status. I would only
retry the provider call if its contract supports idempotent retries, using
the original key within the documented retry window.

## What the customer sees

After a timeout I would show “Checking payment” and query the provider
using the original reference. A confirmed payment leads to the receipt.
A final decline may allow a fresh attempt. I would limit the number of
status checks. If the outcome remained unclear, I would keep the payment
pending and flag it for reconciliation. The customer has to wait for an
answer, but can leave the page and check back without paying again.

## A repeat click in a local test

I modeled a single bill in an in-memory SQLite database for this portfolio.
A unique index allowed one pending or paid attempt per bill. With the first
reply missing, a second click produced no additional dispatch in the model.
After a status inquiry confirmed the payment, a late confirmation changed
zero rows. A separate bill could be retried after a final decline.

## What I would test with a provider

I would have a test provider record a charge and withhold its reply. Then
I would submit the same payment again, return a successful inquiry and
deliver the original reply late. The provider should have recorded a
single charge. Reopening the bill should show the original receipt.
