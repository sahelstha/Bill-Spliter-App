from expenses.models import Expense, ExpenseSplit
from django.db.models import Sum
from decimal import Decimal
from settlement.models import Settlement
from groups.models import GroupMembers


def calculate_net_balance(user, group):
    paid = Expense.objects.filter(
        paid_by = user,
        group=group
        ).aggregate(total_paid=Sum("amount"))["total_paid"] or Decimal("0.00")

    owes = ExpenseSplit.objects.filter(
        user=user, 
        expense__group = group
        ).aggregate(total_owes=Sum("amount_owed"))["total_owes"] or Decimal("0.00")

    received = Settlement.objects.filter(
        paid_to=user, 
        group=group
        ).aggregate(total_received=Sum("amount"))["total_received"] or Decimal("0.00")

    paid_settlements = Settlement.objects.filter(
        paid_by=user, 
        group=group
        ).aggregate(total_paid=Sum("amount"))["total_paid"] or Decimal("0.00")

    calculation_formula = paid - owes - received + paid_settlements

    return calculation_formula


# this function here tell how much user_a owes user_b in the group and negative means b is one who owe a
def calculate_pairwise_balance(user_a, user_b,  group):
    a_owes_b = ExpenseSplit.objects.filter(
        user=user_a, 
        expense__group=group,
        expense__paid_by=user_b
        ).aggregate(a_owes_b=Sum("amount_owed"))["a_owes_b"] or Decimal("0.00")

    b_owes_a = ExpenseSplit.objects.filter(
        user=user_b, 
        expense__group=group,
        expense__paid_by=user_a
        ).aggregate(b_owes_a=Sum("amount_owed"))["b_owes_a"] or Decimal("0.00")

# here checks the settlement table also who paid who here and how much
    a_paid_b = Settlement.objects.filter(
        paid_by=user_a, 
        paid_to=user_b,
        group=group
        ).aggregate(a_pays_b=Sum("amount"))["a_pays_b"] or Decimal("0.00")

    b_paid_a = Settlement.objects.filter(
        paid_by=user_b, 
        paid_to=user_a,
        group=group
        ).aggregate(b_pays_a=Sum("amount"))["b_pays_a"] or Decimal("0.00")

    net = (a_owes_b - a_paid_b) - (b_owes_a - b_paid_a)

    return net


def simplify_debts(group):
    members = [member.user for member in GroupMembers.objects.filter(group=group)]

    balances = {}

    for member in members:
        balance = calculate_net_balance(member, group)
        if balance != 0:
            balances[member] = balance

    transactions = []

    while balances:
        creditor = max(balances, key=lambda x: balances[x])
        debtor = min(balances, key=lambda x: balances[x])

        if balances[creditor] <= 0 or balances[debtor] >=0:
            break

        amount = min(balances[creditor], -balances[debtor])

        transactions.append({
            "from": debtor,
            "to": creditor,
            "amount":amount
        })

        balances[creditor] -= amount
        balances[debtor] += amount

        if balances[creditor] == 0:
            del balances[creditor]

        if balances[debtor] == 0:
            del balances[debtor]

    return transactions