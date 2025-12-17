import { useState } from "react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    firstName:"", lastName:"", email:"", country:"India",
    streetAddress:"", city:"", state:"", PinCode:"",
    comments:false, candidates:false, offers:false, pushNotifications:""
  })

  function changeHandler(event) {
    const {name, value, checked, type} = event.target;
    setFormData( (prev) => ({...prev, [name]:type === "checkbox" ? checked: value}) );
  }

  function submitHandler(event) {
    event.preventDefault();

    console.log("Finally printing the value of Form Data:");
    console.log(formData)
  }

  return (
   <div className="flex flex-col items-center mt-6 p-6 bg-white shadow-lg rounded-xl w-full max-w-2xl mx-auto transition-all">
   <form onSubmit={submitHandler}>

    <label htmlFor="firstName  text-base">First name</label>
    <br/>
    <input
      type="text"
      name="firstName"
      id="firstName"
      placeholder="Vivek"
      value={formData.firstName}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
      
    />

    <br/>
    <label htmlFor="lastName" className="font-normal
">Last name</label>
    <br/>
    <input
      type="text"
      name="lastName"
      id="lastName"
      placeholder="Thote"
      value={formData.lastName}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
    />

    <br/>
    <label htmlFor="email" className="font-normal
">Email Address</label>
    <br/>
    <input
      type="email"
      name="email"
      id="email"
      placeholder="vivek@abcd.com"
      value={formData.email}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
    />

    <br/>
    <label htmlFor="country" className="font-normal
">Country</label>
    <br/>
    <select
      id="country"
      name="country"
      value={formData.country}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
      >

      <option>India</option>
      <option>United States</option>
      <option>Canada</option>
      <option>Mexico</option>
      <option>Rasia</option> 
    </select>

    <br/>
    <label htmlFor="streetAddress" className="font-normal
">Street Address</label>
    <br/>
    <input
      type="text"
      name="streetAddress"
      id="streetAddress"
      placeholder="B-25C"
      value={formData.streetAddress}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
    />

    <br/>
    <label htmlFor="city" className="font-normal
">City</label>
    <br/>
    <input
      type="text"
      name="city"
      id="city"
      placeholder="Shevgaon"
      value={formData.city}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
    />

  <br/>
    <label htmlFor="state" className="font-normal
">State / Province</label>
    <br/>
    <input
      type="text"
      name="state"
      id="state"
      placeholder="Maharastra"
      value={formData.state}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
    />

    <br/>
    <label htmlFor="postalCode" className="font-normal
">PinCode</label>
    <br/>
    <input
      type="text"
      name="postalCode"
      id="postalCode"
      placeholder="110077"
      value={formData.postalCode}
      onChange={changeHandler}
      className="outline 
          border 
          border-blue-300 
          rounded-lg 
          p-2 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:border-transparent 
          transition 
          placeholder-gray-400"
    />

    <br/>
    <br/>
    <fieldset  className="border p-4 rounded-lg mt-4" >
      <legend className="text-lg font-semibold text-blue-600">By Email</legend>

      <div className="flex items-start space-x-3 mt-4">
      <input
        id="comments"
        name="comments"
        type="checkbox"
        checked={formData.comments}
        onChange={changeHandler}
        className="w-5 h-5 mt-1 accent-blue-600 cursor-pointer"
      />
      <div>
        <label htmlFor="comments" className="font-semibold  text-base cursor-pointer">Comments</label>
        <p className="text-gray-600 text-sm">Get notified when someones posts a comment on a posting.</p>
      </div>
      </div>

      <div className="flex items-start space-x-3 mt-4"> 
      <input id="candidates"
       name="candidates"
        type="checkbox"
         checked={formData.candidates}
         onChange={changeHandler} 
          className="w-5 h-5 mt-1 accent-blue-600 cursor-pointer"
         /> 
         <div> 
         <label htmlFor="candidates" className="font-semibold cursor-pointer">Candidates</label> <p className="text-gray-600 text-sm">Get notified when a candidate applies for a job.</p> </div> </div>

      <div className="flex items-start space-x-3 mt-4">
      <input
        id="offers"
        name="offers"
        type="checkbox"
        checked={formData.offers}
        onChange={changeHandler}
        className="w-5 h-5 mt-1 accent-blue-600 cursor-pointer"
      />
      <div>
        <label htmlFor="offers" className="font-semibold cursor-pointer">Offers</label>
        <p className="text-gray-600 text-sm">Get notified when a candidate accepts or rejects an offer.

</p>
      </div>
      </div>
      


    </fieldset>

    <br/>
   
    <fieldset className="mt-4 p-4 border border-gray-300 rounded-xl">
      <legend   className="text-lg font-semibold text-blue-600">Push Notifications</legend>
      <p className="text-gray-600 text-sm mb-4">These are delivered via SMS to your mobile phone.</p>

      <input
        type="radio"
        id="pushEverything"
        name="pushNotifications"
        value="Everything"
        onChange={changeHandler}
      />

      <label htmlFor="pushEverything"  className="font-semibold  text-base cursor-pointer">Everything</label>

      <br/>
      <input
        type="radio"
        id="pushEmail"
        name="pushNotifications"
        value="Same as email"
        onChange={changeHandler}
      />

      <label htmlFor="pushEmail"  className="font-semibold  text-base cursor-pointer">Same as email</label>

      <br/>
      <input
        type="radio"
        id="pushNothing"
        name="pushNotifications"
        value="No Push Notifications"
        onChange={changeHandler}
      />

      <label htmlFor="pushNothing"  className="font-semibold  text-base cursor-pointer" >No Push Notifications</label>

    </fieldset>

  <br></br>
  <br>

  </br>

   <button
     className="
    bg-blue-600 
    text-white 
    font-semibold 
    rounded-lg 
    py-2 
    px-5 
    shadow-md
    transition 
    duration-200 
    ease-out
    hover:bg-blue-700 
    hover:shadow-lg
    active:scale-95
    focus:outline-none 
    focus:ring-2 
    focus:ring-blue-400 
    focus:ring-offset-2
  "
   >Save</button>






   </form>

   </div>
  );
}

export default App;
