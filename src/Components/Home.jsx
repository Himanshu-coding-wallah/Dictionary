import React, { useState } from 'react'
import { useRef } from 'react'

function Home(){

    const [input,setInput] = useState(false)
    const [vocab, setVocab] = useState([{
        id: Date.now(),
        word: "hut",
        mean: "a house made of tree sticks, leaves and do not use any modern machinary to build",
        use: {
            1:"villages have huts in which people live",
            2:"huts are made up of sticks and leaves",
        }
    }])
    const ref1 = useRef()
    const ref2 = useRef()
    const ref3 = useRef()
    const ref4 = useRef()
    const ref5 = useRef()

    const addWord = ()=>{
        const word = ref1.current.value
        const mean = ref2.current.value
        const use1 = ref3.current.value
        const use2 = ref4.current.value
        const use3 = ref5.current.value

        const newVocab = {
            id: Date.now(),
            word: word,
            mean: mean,
            use: {
                1: use1,
                2: use2,
                3: use3,
            }
        }
        setVocab([... vocab, newVocab])
    }

    return (
        <>
        {!input && (
            <>
            <button onClick={()=>{
                setInput(!input)}}>Add New Word</button>
            {vocab.map((e)=>{
                return(
                    <div key={e.id}>
                        <div >word-- {e.word}</div>
                        <div>
                            <div>
                            mean- {e.mean}
                            </div>
                            <div>
                            use1- {e.use[1]}
                            </div>
                            <div>
                            use2- {e.use[2]}
                            </div>
                        </div>
                    </div>
                )
            })}
            </>
        )}

        {input && (
            <>
                <div>
                    <form action="">
                        <input type="text" placeholder="Add Word" ref={ref1} />
                        <input type="text" placeholder="Add Meaning" ref={ref2} />
                        <input type="text" placeholder="Usage 1" ref={ref3} />
                        <input type="text" placeholder="Usage 2" ref={ref4}/>
                        <input type="text" placeholder="Usage 3" ref={ref5} />
                    </form>
                    <button onClick={()=>{addWord()
                        setInput(!input)
                    }}>Add</button>
                </div>
            </>
        )}
        </>
    )
}

export default Home