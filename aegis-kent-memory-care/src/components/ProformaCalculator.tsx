'use client';

import { useMemo, useState } from 'react';

const beds = 48;

function currency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProformaCalculator() {
  const [monthlyRate, setMonthlyRate] = useState(8000);
  const [occupancy, setOccupancy] = useState(0.9);
  const [opex, setOpex] = useState(3650000);
  const [purchasePrice, setPurchasePrice] = useState(9000000);

  const results = useMemo(() => {
    const occupiedBeds = beds * occupancy;
    const residentRevenue = occupiedBeds * monthlyRate * 12;
    const otherRevenue = residentRevenue * 0.05;
    const totalRevenue = residentRevenue + otherRevenue;
    const noi = totalRevenue - opex;
    const noiMargin = totalRevenue > 0 ? noi / totalRevenue : 0;
    const capRate = purchasePrice > 0 ? noi / purchasePrice : 0;
    return { occupiedBeds, residentRevenue, totalRevenue, noi, noiMargin, capRate };
  }, [monthlyRate, occupancy, opex, purchasePrice]);

  return (
    <section>
      <h2>Interactive 48-Bed Pro Forma Model (Memory Care)</h2>
      <p className="small">
        Adjust assumptions to test pricing, occupancy, and expenses for a boutique 48-bed memory care facility.
      </p>
      <div className="grid cols-2">
        <div>
          <label htmlFor="rate">Average monthly resident rate</label>
          <input
            id="rate"
            type="number"
            value={monthlyRate}
            min={4000}
            max={12000}
            step={100}
            onChange={(e) => setMonthlyRate(Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="occupancy">Occupancy</label>
          <input
            id="occupancy"
            type="number"
            value={occupancy}
            min={0.5}
            max={1}
            step={0.01}
            onChange={(e) => setOccupancy(Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="opex">Annual operating expenses</label>
          <input
            id="opex"
            type="number"
            value={opex}
            min={2000000}
            step={50000}
            onChange={(e) => setOpex(Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="price">Acquisition price</label>
          <input
            id="price"
            type="number"
            value={purchasePrice}
            min={4000000}
            step={100000}
            onChange={(e) => setPurchasePrice(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="grid cols-2" style={{ marginTop: '1rem' }}>
        <div className="kpi">
          <span>Occupied beds</span>
          <strong>{results.occupiedBeds.toFixed(1)}</strong>
        </div>
        <div className="kpi">
          <span>Annual resident revenue</span>
          <strong>{currency(results.residentRevenue)}</strong>
        </div>
        <div className="kpi">
          <span>Total annual revenue (with 5% ancillaries)</span>
          <strong>{currency(results.totalRevenue)}</strong>
        </div>
        <div className="kpi">
          <span>NOI</span>
          <strong>{currency(results.noi)}</strong>
        </div>
        <div className="kpi">
          <span>NOI margin</span>
          <strong>{(results.noiMargin * 100).toFixed(1)}%</strong>
        </div>
        <div className="kpi">
          <span>Implied cap rate</span>
          <strong>{(results.capRate * 100).toFixed(2)}%</strong>
        </div>
      </div>
    </section>
  );
}
