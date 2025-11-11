import React, { useState } from "react";
import './DataEntryForm.css';

function DataEntryForm(){

    const provinces = ['Alberta', 'British Columbia', 'Manitoba', 
        'New Brunswick', 'Newfoundland and Labrador',
        'Nova Scotia', 'Ontario', 'Prince Edward Island', 
        'Quebec', 'Saskatchewan'
    ]
    const [userData, setUserData] = useState({
    email: '',
    full_name: '',
    address1: '',
    address2: '',
    city: '',
    province: '',
    postal_code: ''
    })
    const [submitted, setSubmitted] = useState(false);
    
    const handleFormChange = (e) => {
        e.preventDefault();
        const {name, value} = e.target;
        setUserData({
            ...userData,
            [name]: value
        });
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form Submitted Successfully!");
        console.log("User Data Submitted: ", userData);
        setSubmitted(true);
    }
    return (
        
        <div>
            {submitted ? (
       <div className="submitted-container">
    <p><span className="label">Email:</span> {userData.email}</p>
    <p><span className="label">Full Name:</span> {userData.full_name}</p>
    <p><span className="label">Address:</span> {userData.address1}</p>
    <p><span className="label">City:</span> {userData.city}</p>
    <p><span className="label">Province:</span> {userData.province}</p>
    <p><span className="label">Postal Code:</span> {userData.postal_code}</p>
  </div>
      ) : (
        <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col">
                        <label>Email</label>
                            <input type="email" 
                                name="email" 
                                placeholder="Enter email"
                                value={userData.email}
                                onChange={handleFormChange}/>
                    </div>
                    <div className="col">
                        <label>Name</label>
                            <input type="text" 
                                name="full_name" 
                                placeholder="Full Name"
                                value={userData.full_name}
                                onChange={e => handleFormChange(e)}/>
                    </div>
                </div>
                <div className="col">
                    <label>Address</label>
                        <input type="text" 
                            name="address1" 
                            placeholder="1234 Main St"
                            value={userData.address1}
                            onChange={handleFormChange}/>  
                </div>
                <div className="col">
                    <label>Address 2</label>
                        <input type="text" 
                            name="address2" 
                            placeholder="Apartment, studio or floor"
                            value={userData.address2}
                            onChange={handleFormChange}/>
                </div>
                <div className="row">
                    <div className="col">
                        <label>City</label>
                            <input type="text" 
                                name="city" 
                                value={userData.city}
                                onChange={handleFormChange}/>
                        
                        </div>
                    <div className="col">
                        <label>Province</label>
                            <select 
                                name="province"
                                value={userData.province}
                                onChange={handleFormChange}>
                                <option value="">Choose...</option>
                                {
                                    provinces.map(province => (
                                        <option key={province} value={province}>{province}</option>
                                    ))
                                }
                            </select>
                    </div>
                    <div className="col">
                        <label>Postal Code</label>
                            <input type="text" 
                                name="postal_code" 
                                value={userData.postal_code}
                                onChange={handleFormChange}/>
                    </div>
                </div>
                <button type="submit">Submit</button>
            
        </form>
        )} 
        </div>
    )
}


export default DataEntryForm;