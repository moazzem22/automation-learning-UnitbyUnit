

class BankAccount {
    #balance;
    #owner;

    constructor(owner, initialBalance )
    {
        this.#owner = owner 
        this.#balance = initialBalance;
    }
    getBalance(){
        return this.#balance;
    }
   deposit(amount){
        this.#balance += amount;
   }
   withdraw(amount){
    if (amount <= 0) {
  throw new Error('Withdrawal amount must be positive');
    }
   if(amount > this.#balance)
    {
        throw new Error('Insufficient funds');
    }
    this.#balance = this.#balance - amount;
}
}

module.exports = BankAccount;