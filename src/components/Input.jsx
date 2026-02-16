import React, { useId } from 'react';

function InputBox({
  label,
  amount,
  onamountchange,
  oncurrencychange,
  currencyoption = [],
  selectcurrency = "usd",
  amountdisable = false,
  currencydisable = false,
  className = "",
}) {
  const id = useId();

  return (
    <div className={`bg-gray-100 p-3 rounded-lg text-sm flex ${className}`}>
      <div className="w-1/2 pr-2">
        <label htmlFor={id} className="text-gray-600 mb-2 inline-block">
          {label}
        </label>
        <input
          id={id}
          className="outline-none w-full bg-white text-black rounded-md py-1.5 px-2 border border-gray-300 shadow-sm"
          type="number"
          placeholder="Amount"
          value={amount}
          disabled={amountdisable}
          onChange={(e) => onamountchange && onamountchange(Number(e.target.value))}
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right pl-2">
        <p className="text-gray-600 mb-2 w-full">Currency Type</p>
        <select
          className="rounded-lg px-2 py-1 bg-amber-200 text-black cursor-pointer outline-none"
          value={selectcurrency}
          onChange={(e) => oncurrencychange && oncurrencychange(e.target.value)}
          disabled={currencydisable}
        >
          {currencyoption.map((curr) => (
            <option key={curr} value={curr}>
              {curr.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
