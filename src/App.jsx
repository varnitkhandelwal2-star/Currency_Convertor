import { useState } from "react";
import "./App.css";
import InputBox from "./components/input";
import useCurrencyInfo from "./customhooks/usecurrencyinfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const { data: currencyInfo, isLoading, error } = useCurrencyInfo(from);
  const currencyOptions = Object.keys(currencyInfo || {});

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    if (!currencyInfo || !currencyInfo[to]) return;
    const rate = currencyInfo[to];
    setConvertedAmount((amount * rate).toFixed(2));
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url("https://imgs.search.brave.com/kWdpHqLO98Wf-lMplTQXeJowkq7gUs0S1NUoIRHZSSU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE3/MjUyODM3My9waG90/by9vcmFuZ2UtYmFj/a2dyb3VuZC13aXRo/LXNoYWRvdy5qcGc_/Yj0xJnM9NjEyeDYx/MiZ3PTAmaz0yMCZj/PXBMYll0ZUIwV0hN/bGhlZG9EU25jWENM/T0N5dlNIc1hnUGFT/ZXAtTVU4aUU9")`,
      }}
    >
      <div className="w-full max-w-md mx-auto border border-gray-100 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
        
          <div className="w-full mb-3">
            <InputBox
              label="From"
              amount={amount}
              currencyoption={currencyOptions}
              oncurrencychange={(currency) => setFrom(currency)}
              selectcurrency={from}
              onamountchange={(value) => setAmount(value)}
            />
          </div>

         
          <div className="relative w-full h-0.5">
            <button
              type="button"
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white rounded-full bg-blue-600 text-white px-3 py-1 text-sm hover:bg-blue-700"
              onClick={swap}
            >
              Swap
            </button>
          </div>

          
          <div className="w-full mt-3 mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyoption={currencyOptions}
              oncurrencychange={(currency) => setTo(currency)}
              selectcurrency={to}
              amountdisable
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-all"
            disabled={isLoading || error}
          >
            {isLoading
              ? "Loading..."
              : error
              ? "Conversion Failed"
              : `Convert ${from} to ${to}`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
