export default function UserInput({ userInput, setUserInput, onCalculate }) {
    const inputChangeHandler = (input, value) => {
        setUserInput((prevInput) => {
            return {
                ...prevInput,
                [input]: value,
            };
        });
    };
    const submitHandler = (event) => {
        event.preventDefault();
        onCalculate(userInput);
    };
    const clearHandler = () => {
        setUserInput({
            'current-savings': 10000,
            'yearly-contribution': 1200,
            'expected-return': 7,
            'duration': 10,
        });
    };
    const isFormInvalid = userInput['current-savings'] < 1 || userInput['yearly-contribution'] < 1 || userInput['expected-return'] < 1 || userInput['duration'] < 1;
    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label htmlFor="">Initial Investment</label>
                    <input type="number" id="initial-investment" required value={userInput['current-savings']} onChange={(event) => inputChangeHandler('current-savings', event.target.value)} />
                </p>
                <p>
                    <label htmlFor="">Annual Investment</label>
                    <input type="number" id="annual-investment" required value={userInput['yearly-contribution']} onChange={(event) => inputChangeHandler('yearly-contribution', event.target.value)} />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label htmlFor="">Expected Return</label>
                    <input type="number" id="expected-return" required value={userInput['expected-return']} onChange={(event) => inputChangeHandler('expected-return', event.target.value)} />
                </p>
                <p>
                    <label htmlFor="">Duration</label>
                    <input type="number" id="duration" required value={userInput['duration']} onChange={(event) => inputChangeHandler('duration', event.target.value)} />
                </p>
            </div>
            <p className="actions">
                <button type="reset" className="buttonAlt" onClick={clearHandler}>Reset</button>
                <button type="submit" className="button" onClick={submitHandler} disabled={isFormInvalid}>Calculate</button>
            </p>
        </section>
    )
}