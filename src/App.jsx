import { useState } from 'react'

import kashmir from "./assets/kashmir.jpg"
import kashmirvideo from "./assets/kashmirvideo.mp4"

import coding from "./assets/coding.jpg"
import codingvideo from "./assets/codingvideo.mp4"

import gamingpc from "./assets/gamingpc.jpg"
import gamingpcvideo from "./assets/gamingpcvideo.mp4"

import nature from "./assets/nature.jpg"
import naturevideo from "./assets/naturevideo.mp4"

import sea from "./assets/sea.jpg"
import seavideo from "./assets/seavideo.mp4"


import { Post } from './components/posts'
import './App.css'

function App() {
 
  const all_posts = [

    {
      title: "post 1",
      desc: "jkasdh jlaksdhja ajlsdhfjal aljsdhjlfah ajsldhfjlas lajsdhfj",
      image: kashmir,
      video: kashmirvideo,
      
    },

    {
      title: "post 2",
      desc: "jkasdh jlaksdhja ajlsdhfjal aljsdhjlfah ajsldhfjlas lajsdhfj",
      image: coding,
      video: codingvideo,
    },
    
    {
      title: "post 3",
      desc: "jkasdh jlaksdhja ajlsdhfjal aljsdhjlfah ajsldhfjlas lajsdhfj",
      image: gamingpc,
      video: gamingpcvideo,
    },

    {
      title: "post 4",
      desc: "jkasdh jlaksdhja ajlsdhfjal aljsdhjlfah ajsldhfjlas lajsdhfj",
      image: nature,
      video: naturevideo,
    },

    {
      title: "post 5",
      desc: "jkasdh jlaksdhja ajlsdhfjal aljsdhjlfah ajsldhfjlas lajsdhfj",
      image: sea,
      video: seavideo,
    },
  ]


  return (
 <>
 
 <div className="all-posts">

  {all_posts.map((singlepost) => {
    return <Post 
    key={singlepost.title}
    title={singlepost.title}
    desc={singlepost.desc}
    image={singlepost.image}
    video={singlepost.video}
    />
  })}
  
 </div>
</>
  )
}

export default App
