import React from 'react'
import axios from 'axios'

 export default function Api() {
  async function getMeal(){
   let {data}=await axios.get (`https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata`)

  }
 
  return<>
  
  
  </>
}
