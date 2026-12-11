
import React, { useState } from 'react';
import {
  Wallet, Smartphone, Wifi, Lightbulb, Tv,
  GraduationCap, History, ShieldCheck, Menu, X,
  ArrowUpRight, ArrowDownLeft, CreditCard,
  Home, CheckCircle, AlertCircle
} from 'lucide-react';

const services = [
  { name: 'Buy Airtime', detail: 'Top up any supported network', icon: Smartphone },
  { name: 'Buy Data', detail: 'Purchase mobile data bundles', icon: Wifi },
  { name: 'Electricity', detail: 'Pay supported electricity bills', icon: Lightbulb },
  { name: 'Cable TV', detail: 'Renew TV subscriptions', icon: Tv },
  { name: 'Exam Services', detail: 'WAEC, NECO, JAMB and more', icon: GraduationCap },
  { name: 'Transactions', detail: 'View your payment history', icon: History }
];

const nav = ['Overview', 'Airtime', 'Data', 'Electricity', 'Cable TV', 'Exam Services', 'Transactions'];

export default function App() {
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [network, setNetwork] = useState('MTN');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [provider, setProvider] = useState('');
  const [account, setAccount] = useState('');
  const [plan, setPlan] = useState('');
  const [transactions, setTransactions] = useState([]);

  function chooseService(name) {
    setActive(name);
    setNotice('');
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submitDemo(e) {
    e.preventDefault();
    setNotice('');

    if (active === 'Airtime' || active === 'Data') {
      if (!/^0[789][01]\d{8}$/.test(phone)) {
        setNotice('Please enter a valid 11-digit Nigerian phone number.');
        return;
      }
    }

    if (active === 'Airtime' && Number(amount) < 50) {
      setNotice('Minimum airtime amount is ₦50.');
      return;
    }

    if (active === 'Airtime' && Number(amount) > 50000) {
      setNotice('Maximum airtime amount is ₦50,000.');
      return;
    }

    if (active === 'Electricity' || active === 'Cable TV') {
      if (!provider || !account) {
        setNotice('Please select a provider and enter your account or meter number.');
        return;
      }
    }

    const record = {
      id: Date.now(),
      service: active,
      details: active === 'Airtime' ? `${network} - ${phone}` :
        active === 'Data' ? `${network} - ${plan} - ${phone}` :
        `${provider} - ${account}`,
      amount: active === 'Airtime' ? Number(amount) : 0,
      status: 'Demo only'
    };

    setTransactions(old => [record, ...old]);
    setNotice('Demo request created successfully. No money was charged and no service was delivered.');
  }

  function renderForm() {
    return (
      <div className="service-form">
        <h2>{active}</h2>
        <p className="muted">Complete the details below to preview your request.</p>

        <form onSubmit={submitDemo}>
          {(active === 'Airtime' || active === 'Data') && (
            <>
              <label>Mobile network</label>
              <select value={network} onChange={e => setNetwork(e.target.value)}>
                <option>MTN</option>
                <option>Airtel</option>
                <option>Glo</option>
                <option>9mobile</option>
              </select>

              <label>Phone number</label>
              <input
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="08012345678"
                type="tel"
                maxLength={11}
                required
              />
            </>
          )}

          {active === 'Airtime' && (
            <>
              <label>Amount (₦)</label>
              <input
                type="number"
                min="50"
                max="50000"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount"
                required
              />
            </>
          )}

          {active === 'Data' && (
            <>
              <label>Select data plan</label>
              <select value={plan} onChange={e => setPlan(e.target.value)} required>
                <option value="">Choose a plan</option>
                <option>500MB</option>
                <option>1GB</option>
                <option>2GB</option>
                <option>5GB</option>
                <option>10GB</option>
              </select>
            </>
          )}

          {(active === 'Electricity' || active === 'Cable TV') && (
            <>
              <label>Select provider</label>
              <select value={provider} onChange={e => setProvider(e.target.value)} required>
                <option value="">Choose provider</option>
                {active === 'Electricity' ? (
                  <>
                    <option>IKEDC</option>
                    <option>EKEDC</option>
                    <option>Abuja Electricity</option>
                    <option>Kano Electricity</option>
                    <option>Ibadan Electricity</option>
                  </>
                ) : (
                  <>
                    <option>DSTV</option>
                    <option>GOTV</option>
                    <option>Startimes</option>
                  </>
                )}
              </select>

              <label>{active === 'Electricity' ? 'Meter number' : 'Smartcard number'}</label>
              <input
                value={account}
                onChange={e => setAccount(e.target.value)}
                placeholder="Enter account number"
                required
              />
            </>
          )}

          {active === 'Exam Services' && (
            <>
              <label>Examination type</label>
              <select value={provider} onChange={e => setProvider(e.target.value)} required>
                <option value="">Choose examination</option>
                <option>WAEC</option>
                <option>NECO</option>
                <option>JAMB</option>
              </select>
              <p className="muted">PIN purchase will be enabled after provider integration.</p>
            </>
          )}

          <button className="primary-button" type="submit">
            Preview Request <ArrowUpRight size={17}/>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">R</div>
          <span>Rowpay<span className="brand-accent">9ja</span></span>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={20}/>
          </button>
        </div>

        <p className="nav-label">MENU</p>

        {nav.map(item => (
          <button
            key={item}
            className={`nav-link ${active === item ? 'selected' : ''}`}
            onClick={() => chooseService(item)}
          >
            {item === 'Overview' ? <Home size={18}/> :
              item === 'Airtime' ? <Smartphone size={18}/> :
              item === 'Data' ? <Wifi size={18}/> :
              item === 'Electricity' ? <Lightbulb size={18}/> :
              item === 'Cable TV' ? <Tv size={18}/> :
              item === 'Exam Services' ? <GraduationCap size={18}/> :
              <History size={18}/>}
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <ShieldCheck size={18}/>
          <span>Secure payments<br/><small>Integration pending</small></span>
        </div>
      </aside>

      {menuOpen && (
        <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close menu"/>
      )}

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)}>
            <Menu/>
          </button>
          <div className="breadcrumb">Dashboard <span>/</span> {active}</div>
          <div className="profile">
            <div className="avatar">R</div>
            <span>Guest account</span>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">WELCOME TO ROWPAY9JA</p>
              <h1>{active === 'Overview' ? 'Your payments, simplified.' : active}</h1>
              <p className="muted">A simple way to manage everyday digital payments in Nigeria.</p>
            </div>
            <div className="status-pill"><span/> Development preview</div>
          </div>

          {notice && (
            <div className="notice">
              <AlertCircle size={19}/>
              {notice}
            </div>
          )}

          <div className="wallet-card">
            <div className="wallet-top">
              <span><Wallet size={18}/> Wallet balance</span>
              <span className="demo-tag">DEMO</span>
            </div>
            <div className="balance">₦0.00</div>
            <p>Wallet funding is not connected yet.</p>
            <button className="light-button" onClick={() => setNotice('Wallet funding will be connected after payment integration.')}>
              How to fund wallet <ArrowUpRight size={16}/>
            </button>
          </div>

          {active === 'Overview' && (
            <>
              <div className="section-heading">
                <div>
                  <h2>Our services</h2>
                  <p className="muted">Choose a service to get started</p>
                </div>
              </div>

              <div className="service-grid">
                {services.map(({name, detail, icon: Icon}) => (
                  <button className="service-card" key={name}
                    onClick={() => chooseService(name === 'Buy Airtime' ? 'Airtime' : name === 'Buy Data' ? 'Data' : name)}>
                    <div className="service-icon"><Icon size={22}/></div>
                    <div className="service-copy">
                      <strong>{name}</strong>
                      <small>{detail}</small>
                    </div>
                    <ArrowUpRight className="arrow" size={18}/>
                  </button>
                ))}
              </div>
            </>
          )}

          {['Airtime', 'Data', 'Electricity', 'Cable TV', 'Exam Services'].includes(active) && renderForm()}

          {active === 'Transactions' && (
            <div className="service-form">
              <h2>Transaction History</h2>
              {transactions.length === 0 ? (
                <p className="muted">No demo transactions yet.</p>
              ) : transactions.map(tx => (
                <div className="transaction" key={tx.id}>
                  <div>
                    <strong>{tx.service}</strong>
                    <p className="muted">{tx.details}</p>
                    <small>{tx.status}</small>
                  </div>
                  <span>₦{tx.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}

          <div className="notice info">
            <ShieldCheck size={18}/>
            <span><strong>Important:</strong> This is a development preview. It does not accept money or deliver airtime, data, bills or exam services yet. Verified providers, authentication, payment processing and transaction security must be connected before launch.</span>
          </div>

          <footer>© {new Date().getFullYear()} Rowpay9ja. Built for Nigeria.</footer>
        </section>
      </main>
    </div>
  );
}
