// src/pages/Auth.jsx
import React, { useState } from 'react'
import { signInWithGoogle, requestPhoneVerification, createRecaptcha } from '../lib/firebase'

export default function Auth(){
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [confirmation, setConfirmation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleGoogle(){
    setLoading(true)
    setError(null)
    try{
      await signInWithGoogle()
      // on success, Firebase user will be available via auth observer (implement later)
      alert('Signed in with Google (placeholder)')
    }catch(e){
      console.error(e)
      setError(e.message)
    }finally{ setLoading(false) }
  }

  async function handleSendCode(){
    setLoading(true); setError(null)
    try{
      createRecaptcha('recaptcha-container')
      const conf = await requestPhoneVerification(phone)
      setConfirmation(conf)
      alert('SMS sent. Enter the code to verify.')
    }catch(e){
      console.error(e)
      setError(e.message || String(e))
    }finally{ setLoading(false) }
  }

  async function handleConfirm(){
    setLoading(true); setError(null)
    try{
      if(!confirmation) throw new Error('No confirmation available')
      await confirmation.confirm(code)
      alert('Phone number verified (placeholder)')
    }catch(e){
      console.error(e)
      setError(e.message || String(e))
    }finally{ setLoading(false) }
  }

  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh'}}>
      <div style={{width:380, padding:24, border:'1px solid #eee', borderRadius:12, background:'#fff'}}>
        <h2>Welcome to Y-allo</h2>
        <p>Sign in to continue</p>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          <button onClick={handleGoogle} disabled={loading} style={{padding:12, borderRadius:8, background:'#fff', border:'1px solid #ddd'}}>Sign in with Google</button>

          <div style={{borderTop:'1px solid #f0f0f0', paddingTop:12}}>
            <div id="recaptcha-container"></div>
            <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone e.g. +123456789" />
            {!confirmation ? (
              <button onClick={handleSendCode} disabled={loading || !phone}>Send code</button>
            ) : (
              <div>
                <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter SMS code" />
                <button onClick={handleConfirm} disabled={loading || !code}>Verify</button>
              </div>
            )}
          </div>
        </div>
        {error && <div style={{color:'red',marginTop:8}}>{error}</div>}
      </div>
    </div>
  )
}
