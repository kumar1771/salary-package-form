import './App.css';
function App() {
  return (
      <div className = "App">
        <h1>Salary Package Breakedown</h1>
        <label>
          Please enter your package value :
          <input type="number" placeholder="Enter amount"/>
        </label>
        <br /><br />

        <label>
          Taxable Components:
          <input type="text" placeholder="Enter taxable components"/>
        </label>
        <br /><br />

        <lable>
          Non-Taxable Components:
          <input type="text" placeholder="Enter non-taxable components"/>
        </lable>
        <br /><br />

        <lable>
          Choose Tax Regime:
          <select>
            <option value="old">Old Tax Regime</option>
            <option value="new">New Tax Regime</option>
          </select>
        </lable>
        <br /><br />

        <button type="submit">Submit</button>
      </div>
  );
}

export default App;
