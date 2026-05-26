// src/components/StoryUploader.jsx
import React, { useState } from 'react'
import { uploadFile, addStory } from '../lib/firebase'

export default function StoryUploader({ onUpload, userId = 'anonymous' }){
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)

  async function handleUpload(){
    if(!file) return
    setUploading(true)
    try{
      const url = await uploadFile(file, `stories/${userId}`)
      const type = file.type.startsWith('video') ? 'video' : 'image'
      const story = { url, type, expiresAt: Date.now() + 24*60*60*1000 }
      try{ await addStory(userId, story) }catch(e){ console.warn('addStory failed', e) }
      onUpload && onUpload({ ...story, id: String(Date.now()), user: userId })
      setFile(null)
    }catch(e){
      console.error(e)
      alert('Story upload failed')
    }finally{ setUploading(false) }
  }

  return (
    <div style={{padding:12}}>
      <h4>Create Story</h4>
      <input type="file" accept="image/*,video/*" onChange={e=>setFile(e.target.files[0])} />
      {file && <div style={{marginTop:8}}>
        <div>{file.name}</div>
        <button onClick={handleUpload} disabled={uploading} style={{marginTop:8}}>{uploading? 'Uploading...':'Upload'}</button>
      </div>}
    </div>
  )
}
