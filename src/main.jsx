import React from "react"


function Main() {
    const [meme,setMeme]=React.useState({
        topText: "one",
        bottomText: "Walk into Mordor",
        imageurl: "http://i.imgflip.com/1bij.jpg",
    })

    function handleChange(event){
        const {value,name}=event.currentTarget
        setMeme(prevmeme=>({
            ...prevmeme,
            [name]:value
        }))
     
       
    }

    const [memes,setMemes]=React.useState([])

    React.useEffect(()=>{
        fetch("https://api.imgflip.com/get_memes")
        .then(res=>res.json())
        .then(data=>setMemes(data.data.memes))
    },[])

    function randMeme(){

        const randomnumber=Math.floor(Math.random()*100)
        const randomurl=memes[randomnumber].url
        setMeme(prevmeme=>({
            ...prevmeme,
            imageurl:randomurl

        }))
    }


    return (
      <>
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>
  
                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={meme.bottomText}
                    />
                </label>
                <button onClick={randMeme}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageurl} alt="meme"/>
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
        </>
    )
  }
  export default Main