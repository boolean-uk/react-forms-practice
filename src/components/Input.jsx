import { useState } from "react"
import Textarea from "./Textarea"
import Radio from "./Radio"
import Checkbox from "./Checkbox"

/* eslint-disable react/prop-types */

function Input() {
        const [inputs, setInputs] = useState({
        name:"",
        address:"",
        phone:"",
        email:"",
        complaint:"",
        contact:"",
        consent:false})

    const handleChange = (event) => {
        const name = event.target.name 
        const value = event.target.value 
        const type = event.target.type 

        if (name === "name"){
        setInputs({...inputs, name: value})}
        if (name === "address"){
        setInputs({...inputs, address: value})}
        if (name === "phone"){
        setInputs({...inputs, phone: value})}
        if (name === "email"){
        setInputs({...inputs, email: value})}
        if (name === "complaint"){
        setInputs({...inputs, complaint: value})}
        if (name === "contact"){
        setInputs({...inputs, contact: value})}
        if (type === "checkbox" && name === "consent"){
        setInputs({ ...inputs, consent: event.target.checked});}
    }

    return (
        <form className="form">
            <h2>Complaining form!</h2>
            <div className="form__section-left">
                <label>Full name
                    <input type="text" name="name" onChange={(e) => {handleChange(e)}} value={inputs.name}/>
                </label>
                <label>Address
                    <input type="text" name="address" onChange={(e) => {handleChange(e)}} value={inputs.address}/>
                </label>
                <label>Phone Number
                    <input type="tel" name="phone" onChange={(e) => {handleChange(e)}} value={inputs.phone}/>
                </label>
                <label>Email
                    <input type="email" name="email" onChange={(e) => {handleChange(e)}} value={inputs.email}/>
                </label>
            </div>

            <div className="form__section-right">
                <Textarea handleChange={handleChange} inputs={inputs}/>
                <Radio handleChange={handleChange}/>
                <Checkbox handleChange={handleChange}/>
            </div>
            <input type="submit" value="Submit!"/>
        </form>
    )
}

export default Input