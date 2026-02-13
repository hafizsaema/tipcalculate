"use client"
import { type ChangeEventHandler, useState } from 'react'

interface BillInputProps {
  setBill: (bill: number) => void
}

const BillInput = ({ setBill }: BillInputProps) => {
  const handleChanged: ChangeEventHandler<HTMLInputElement> = (event) => {
    setBill(Number(event.target.value))
  }

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">Bill Amount</label>
      <input
        type="number"
        onChange={handleChanged}
        className="border rounded px-3 py-1 w-full"
      />
    </div>
  )
}

interface TipButtonProps {
  setTipPercent: (percent: number) => void
}

const TipButton = ({ setTipPercent }: TipButtonProps) => {
  const percents = [5, 10, 15, 20]

  return (
    <div className="flex gap-2 mb-4 flex-wrap">
      {percents.map(p => (
        <button
          key={p}
          className="border rounded px-3 py-1 hover:bg-gray-100"
          onClick={() => setTipPercent(p)}
        >
          {p}%
        </button>
      ))}
    </div>
  )
}

interface ResultProps {
  tipTotal: number
  total: number
  tipPercent: number
}

const Result = ({ tipTotal, total, tipPercent }: ResultProps) => {
  return (
    <div className="border rounded p-4 bg-gray-50">
      <p className="mb-2">Tip Percent: {tipPercent || 0}%</p>
      <p className="mb-2">Tip Total: {tipTotal.toFixed(2)}</p>
      <p className="font-semibold text-lg">Bill Total: {total.toFixed(2)}</p>
    </div>
  )
}

export default function Page() {
  const [bill, setBill] = useState<number>(0)
  const [tipPercent, setTipPercent] = useState<number>(0)
  const [tipTotal, setTipTotal] = useState<number>(0)
  const [total, setTotal] = useState<number>(0)

  const calculate = () => {
    const tip = bill * (tipPercent / 100)
    setTipTotal(tip)
    setTotal(bill + tip)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md flex gap-8">

        <div className="w-64">
          <h1 className="text-xl font-semibold mb-4">Tip Calculator</h1>
          <BillInput setBill={setBill} />
          <TipButton setTipPercent={setTipPercent} />

          <button
            className="w-full bg-blue-500 text-white rounded py-2 hover:bg-blue-600"
            onClick={calculate}
          >
            Calculate
          </button>
        </div>

        <div className="w-56">
          <h2 className="font-semibold mb-2">Result</h2>
          <Result tipTotal={tipTotal} total={total} tipPercent={tipPercent} />
        </div>

      </div>
    </div>
  )
}