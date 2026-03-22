import { useState } from "react";
import axios from "axios";
import { useAccount } from "./Context/AccountContext";

function BuySell({ setBuySell, id, name }) {
    let [Amount, setAmount] = useState();
    let [Quantity, setQuantity] = useState();
    let [Error, setError] = useState('');
    let { account, setAccount } = useAccount();

    async function buyRequest(e) {
        if (Amount > 0 && Quantity > 0) {
            if (account.amount < Amount) {
                setError('No suffeciant balance is avaliable in account ')
                return;
            }
            await axios.post("http://localhost:3001/stock/buy/api",
                {
                    amount: Amount,
                    quantity: Quantity,
                    name: name,
                    id: id,
                    mode: 'Buy'
                },
                {
                    withCredentials: true
                }).then((res) => {
                    setAmount(0);
                    setQuantity(0);
                    setBuySell(null);
                    setAccount(res.data.data);
                }).catch((err) => {
                    if (err.response.status === 400) {
                        setError(err.response.data.message);

                    }
                })

        }

    }

    function amountHandler(e) {
        setAmount(e.target.value);
        setError('');
    }
    function quantityHandler(e) {
        setQuantity(e.target.value);
        setError('');
    }
    return (
        <div className="container">
            <form onSubmit={(e) => { e.preventDefault() }}>
                <div className="row input-div">
                    <input type="Number" placeholder="Amount.." onChange={(e) => { amountHandler(e) }} value={Amount}></input>
                    <input type="Number" placeholder="Quantity.." onChange={(e) => { quantityHandler(e) }} value={Quantity}></input>
                </div>
                <div className="row text-center">
                    <p className="error-message">{Error}</p>
                </div>
                <div className="row buttons-div">
                    <button className="buy-button" onClick={(e) => { buyRequest(e) }}>Buy</button>
                    <button className='cancel-button' onClick={() => { setBuySell(null) }}>Cancel</button>
                </div>
            </form>
        </div>
    );
}
export default BuySell;