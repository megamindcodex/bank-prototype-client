export function useTransactionDescription() {
  function getTransactionDescription(trx) {
    if (!trx) return ''

    if (trx.type === 'DEPOSIT') {
      return 'Deposit from External'
    }

    if (trx.type === 'WITHDRAW') {
      return trx.direction === 'CREDIT'
        ? `Deposit from ${trx.senderAccountType.toLowerCase()}`
        : `Withdraw to ${trx.receiverAccountType.toLowerCase()}`
    }

    return trx.direction === 'CREDIT'
      ? `Transfer from ${trx.senderAccountName}`
      : `Transfer to ${trx.receiverAccountName}`
  }

  return { getTransactionDescription }
}
