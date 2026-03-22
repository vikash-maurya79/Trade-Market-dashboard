import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import CurrencyRupeeRoundedIcon from '@mui/icons-material/CurrencyRupeeRounded';
import TextField from '@mui/material/TextField';
import PasswordIcon from '@mui/icons-material/Password';
import { useAccount } from './Context/AccountContext';
const bull = (
    <Box
        component="span"
        sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
    </Box>
);

export default function FetchAmountPage({ email }) {
    let [flag, setFlag] = useState(true);
    let [amount, setAmount] = useState(null);
    let [password, setPassword] = useState(null);
    let [error, setError] = useState(null);
    const { account, setAccount } = useAccount();

    if (!account) {
        return (
            <div className="container text-center" style={{ height: '100%', }}>
                <h5 style={{ marginTop: '250px' }}>  <CircularProgress enableTrackSlot size="3rem" /> </h5>
            </div>

        )
    }
    async function addMoneyHandler() {
        try {
            if (amount === null || password === null) {
                setError('Fill all required fields !');
                return;
            }
            let isDone = await axios.post('http://localhost:3001/account/addMoney/api', {
                amount: Number(amount),
                password
            },
                {
                    withCredentials: true
                })
            if (isDone) {
                console.log('Data is coming on frontend after user made a money request', isDone.data.data);
                setFlag(true);
                setAccount(isDone.data.data);
            }

        } catch (error) {

        }
    }
    return (
        <>
            <Card sx={{ minWidth: 275, bgcolor: '#757de8', color: '#ffffff' }}>
                <CardContent>
                    <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14, color: '#ffffff' }}>
                        Account Number - {account.accountNumber}
                        <br />
                        Email - {email}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 1.5, color: '#ffffff' }}>Avaliable balance - {account.amount}<CurrencyRupeeRoundedIcon fontSize='smaller' /></Typography>
                    {flag ?
                        <>
                            <Typography variant="body2">
                                <Button style={{ color: 'black', backgroundColor: 'white' }} variant='contained' onClick={() => { setFlag(false) }}>Add money</Button>
                            </Typography>
                        </>
                        : ''
                    }
                </CardContent>
            </Card>

            {!flag ? <>
                <Card className='mt-5' sx={{ bgcolor: '#757de8' }}>
                    <CardContent>
                        <Typography>

                            <CurrencyRupeeRoundedIcon sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
                            <TextField id="input-with-sx" label="Enter amount" variant="standard" type='Number' onChange={(e) => { setAmount(e.target.value) }} />


                        </Typography>
                        <Typography>

                            <PasswordIcon sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
                            <TextField id="input-with-sx" label="Enter password" variant="standard" type='password' autoComplete='new-password' onChange={(e) => { setPassword(e.target.value) }} />
                            <p style={{ color: '#ff1744' }}>{error}</p>


                        </Typography>
                        <Typography variant="body2" className='mt-5'>
                            <Button style={{ color: 'black', backgroundColor: 'white' }} variant='contained' onClick={addMoneyHandler}>Add</Button>
                        </Typography>
                    </CardContent>
                </Card>
            </>
                : ''
            }
        </>

    );
}
