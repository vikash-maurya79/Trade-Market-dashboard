import axios from "axios";
import Button from '@mui/material/Button'
import { useAuth } from "./AuthContext";
import { useStock } from "./Context/StockContext";
import { useUser } from "./Context/UserContext";
import CircularProgress from '@mui/material/CircularProgress';
import { deepPurple } from "@mui/material/colors";
import TextField from '@mui/material/TextField';
import Avatar from "@mui/material/Avatar";
import { useState } from "react";
import FetchAmountPage from "./FetchAmountPage";
function UserProfilePage() {
    const { setIsLoggedIn } = useAuth();
    const { setHoldings } = useStock();
    const { user, setUser } = useUser();
    let [account, setAccount] = useState(null);
    let [ifsc, setIfsc] = useState(null);
    let [error, setError] = useState(null);
    function accountHandler(e) {

        setAccount(e.target.value);
        console.log(account);
    }
    function ifscHandler(e) {
        setIfsc(e.target.value);
        console.log(ifsc);
    }
    async function demateSubmitRequest() {
        if (account < 10000000 || ifsc === null) {
            setError('Fill all fields carefully !');
            return;
        }
        console.log("account number is", account, 'ifsc code is', ifsc)
        try {
            let res = await axios.post('http://localhost:3001/account/demateAccount/api', {
                accountNumber: account,
                ifscCode: ifsc
            },
                {
                    withCredentials: true
                })
            if (res.status === 200) {
                setUser([res.data.user])
            }
        } catch (error) {
            setError(error.message);
        }
    }
    async function sendLogoutRequest() {
        try {
            await axios.post('http://localhost:3001/user-logout/logout/api',
                {}, {
                withCredentials: true
            })
        }
        catch (error) {
            console.log('error');
        } finally {
            setIsLoggedIn(false);
            setHoldings(null);
        }
    }
    if (!user) {
        return <div className="container text-center" style={{ height: '100%', }}>
            <h5 style={{ marginTop: '250px' }}>  <CircularProgress enableTrackSlot size="3rem" /> </h5>
        </div>
    }
    return (
        <>
            {user.map((singleUser, idx) => {
                const hasAccount = singleUser.demateAccountId?.length > 0;
                return (
                    <div id={idx} className="container text-center profile-page-container">

                        <h5 className="mt-3 mb-5">Profile</h5>
                        <div className="container text-center profile-container">
                            <div className="row">
                                <Avatar sx={{ bgcolor: deepPurple[500], width: 70, height: 70 }}>{singleUser.username[0][0] + singleUser.username[1]}</Avatar>
                            </div>
                            <div className="row">
                                <p style={{ color: 'blue' }}>Hello {singleUser.username} !</p>
                            </div>

                        </div>

                        {hasAccount ? <>
                            <div className="container">
                                <FetchAmountPage email={singleUser.email} />
                            </div>
                        </> : <>
                            <p style={{ color: 'red' }} className="mt-5">Demate account not found , please add !</p>
                            <form onSubmit={(e) => { e.preventDefault() }}>
                                <div className='container'>
                                    <div className="row ">
                                        <TextField id="input-with-sx" label="Enter 8 digit Account Number" variant="standard" type="Number" onChange={(e) => { accountHandler(e) }} />
                                    </div>
                                    <div className="row mt-2">
                                        <TextField id="input-with-sx" label="Enter IFSC code" variant="standard" onChange={(e) => { ifscHandler(e) }} />
                                    </div>
                                    <p style={{ color: 'red' }}>{error}</p>
                                    <div className="row mt-4">
                                        <Button variant="contained" onClick={demateSubmitRequest}>
                                            Add account
                                        </Button>
                                    </div>

                                </div>

                            </form>
                        </>}
                        <Button className="signup-btn" onClick={sendLogoutRequest} variant="outlined" style={{ marginRight: '10px' }}>Logout</Button>

                    </div>
                )
            }

            )
            }
        </>
    );
}

export default UserProfilePage;