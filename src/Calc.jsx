import { Paper } from '@mui/material';
import React, { useState } from 'react'
import { FaCalculator } from 'react-icons/fa'
import { LiaRupeeSignSolid } from 'react-icons/lia'

function Calc() {

    const [amount, setAmount] = useState('');
    const [discount, setDiscount] = useState('');
    const [newPrice, setNewPrice] = useState('');
    const [difference, setDifference] = useState('');



    const handleCalculate = () => {
        if (amount === '' || discount === '') {
            alert('Please enter both amount and discount!');
            return;
        }

        const amt = parseFloat(amount);
        const dis = parseFloat(discount);

        if (isNaN(amt) || isNaN(dis)) {
            alert('Please enter valid numbers!');
            return;
        }

        const discountedPrice = amt - (amt * dis) / 100;
        const diff = amt - discountedPrice;

        setNewPrice(discountedPrice.toFixed(2));
        setDifference(diff.toFixed(2));
    };

    const handleReset = () => {
        setAmount('');
        setDiscount('');
        setNewPrice('');
        setDifference('');
    };



    return (
        <div>
            <nav className='d-flex align-items-center justify-content-center bg-dark' style={{ height: "100px" }}>
                <h1 className='fs-3 text-primary mb-0'><FaCalculator /> DISCOUNT CALCULATOR</h1>
            </nav>


            <div className="row mt-5 mb-5">
                <div className="col-md-4"></div>

                <div className="col-md-4 border border-5 rounded-4 p-4 shadow">
                    <div className="form-control border-0">
                        <h5 className="text-center mb-3 fw-bold text-primary">Discount Calculator</h5>

                        <label className="fw-semibold">Amount</label>
                        <input
                            type="text"
                            placeholder="Enter amount"
                            className="form-control mb-3"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />

                        <label className="fw-semibold">Discount (%)</label>
                        <input
                            type="text"
                            placeholder="Enter discount"
                            className="form-control mb-3"
                            value={discount}
                            onChange={(e) => setDiscount(e.target.value)}
                        />

                        <div className="text-center mt-3">
                            <button className="btn btn-dark text-light me-3" onClick={handleCalculate}>Calculate</button>
                            <button className="btn btn-danger" onClick={handleReset}>Reset</button>
                        </div>
                    </div>
                </div>

                <div className="col-md-4"></div>
            </div>






            <div className="row border border-2 p-4 justify-content-center">
                <div className="row m-3 g-4 justify-content-center">
               
                    <Paper
                        elevation={6}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            textAlign: 'center',
                            width: '250px',
                            height: '250px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            border: '3px solid #0d6efd',
                        }}
                        className="col-md-3"
                    >
                        <h3 className="fw-bold text-primary">Amount Paid</h3>
                        <h5 className="mt-3">
                            <LiaRupeeSignSolid /> {amount || '0.00'}
                        </h5>
                    </Paper>

                 
                    <Paper
                        elevation={6}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            textAlign: 'center',
                            width: '250px',
                            height: '250px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            border: '3px solid #198754',
                        }}
                        className="col-md-3 m-4"
                    >
                        <h3 className="fw-bold text-success">New Price</h3>
                        <h5 className="mt-3">
                            <LiaRupeeSignSolid /> {newPrice || '0.00'}
                        </h5>
                    </Paper>

                    
                    <Paper
                        elevation={6}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            textAlign: 'center',
                            width: '250px',
                            height: '250px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            border: '3px solid #dc3545',
                        }}
                        className="col-md-3"
                    >
                        <h3 className="fw-bold text-danger">Price Difference</h3>
                        <h5 className="mt-3">
                            <LiaRupeeSignSolid /> {difference || '0.00'}
                        </h5>
                    </Paper>
                </div>
            </div>
        </div>
    )
}

export default Calc
