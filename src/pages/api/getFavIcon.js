// import axios from '../../req/axios-url';
import { NextResponse } from 'next/server';

// import { NextApiRequest, NextApiResponse } from 'next';
export default async function handler (req , res) {
    const {domain} = req.query
    try {

      const response = await fetch(`https://${domain}/favicon.ico`);
      const data = await response.json()
      res.status(200).json(data)
    } catch (ex) {
      console.error('Error fetching data:', ex);
      res.status(500).json({message: `Error Fetching from api: ${ex}`})

    }

}

export default async function handler (req , res) {
  try {
    let ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.connection.remoteAddress || req.socket.remoteAddress;
    let link;
    if(req.headers['host'].startsWith('localhost')) {
      //https://ipinfo.io/json
      link = "https://ipwho.is/"
    } else {
      link = `https://ipwho.is/${ip}`
    }
    const response = await fetch(link); //https://ipapi.co/json/
    const data = await response.json()
    // console.log('data: ', data)
    res.status(200).json(data)
  } catch (ex) {
    console.error('Error fetching data:', ex);
    // return NextResponse.json({ message: `Error Fetching from API: ${ex}` }, { status: 500 });
    res.status(500).json({message: `Error Fetching from api: ${ex}`})

  }

}