import { formatter } from '../../src/util/investment';

export default function Results({ results, clearRowByYearHandler, clearHandler }) {
    return (
        <section id="results">
            <table id="result">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest (Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {results.length > 0 && results.map((year) => (
                        <tr key={year.year}>
                            <td>{year.year}</td>
                            <td>{formatter.format(year.valueEndOfYear)}</td>
                            <td>{formatter.format(year.interest)}</td>
                            <td>{formatter.format(year.valueEndOfYear - year.annualInvestment * year.year)}</td>
                            <td>{formatter.format(year.annualInvestment * year.year)}</td>
                            <td><button onClick={() => clearRowByYearHandler(year.year)} disabled={results.length === 0}>Clear</button></td>
                        </tr>
                    ))}
                    {results.length === 0 ? (
                        <tr>
                            <td colSpan="6" className="center">No data found</td>
                        </tr>
                    ):(
                        <tr>
                            <td colSpan="6" className="center">
                                <button onClick={clearHandler} disabled={results.length === 0}>Clear</button>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </section>
    )
}