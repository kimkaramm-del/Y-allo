// src/components/MessageComposer.jsx
import React, { useState } from 'react'
import { uploadFile, sendMessage } from '../lib/firebase'

export default function MessageComposer({ onSend, chatId = 'general' }){
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)

  async function handleSend(e){
    e.preventDefault()
    if(!text && !file) return
    setUploading(true)
    try{
      let payload: any = { text }
      if(file){
        const url = await uploadFile(file, `chats/${chatId}`)
        if(file.type.startsWith('video')) payload.video = url
        else payload.image = url
      }
      // send to Firestore
      try{ await sendMessage(chatId, payload) }catch(e){ console.warn('sendMessage failed', e) }

      onSend && onSend(payload)
      setText('')
      setFile(null)
    }catch(e){
      console.error('upload/send failed', e)
      alert('Upload failed')
    }finally{ setUploading(false) }
  }

  return (
    <form onSubmit={handleSend} style={{display:'flex',gap:8, padding:12, borderTop:'1px solid #eee'}}>
      <input type="file" accept="image/*,video/*" onChange={(e)=>setFile(e.target.files[0])} />
      <input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a message" style={{flex:1,padding:8,borderRadius:8,border:'1px solid #ddd'}} />
      <button type="submit" disabled={uploading} style={{background:'var(--accent)',color:'var(--accent-contrast)',border:'none',padding:'8px 12px',borderRadius:8}}>Send</button>
    </form>
  )
}
