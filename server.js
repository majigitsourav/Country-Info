const http = require('http');
const url = require('url');

const server = http.createServer(async(req,res)=>{
    if(req.url.startsWith('/api/country') && req.method === 'GET'){
        const parsedUrl = url.parse(req.url,true);
        const countryName = parsedUrl.query.name;

        if(!countryName){
            res.writeHead(400,{'Content-Type' : 'application/json' });
            res.write(JSON.stringify({error : "Invalid query parameter : Please provide a valid country name."}));
            res.end();
            return;
        }
        const apiURL = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
        const response = await fetch(apiURL);
        if(!response.ok){
            res.writeHead(response.status, { 'Content-type': 'application/json' });
            res.write(JSON.stringify({error:"Country not found"}));
            res.end();
            return;
        }
        const data = await response.json();
        const countryInfo = data[0]; 
        const result = {
            name : countryInfo.name.common,
            capital : countryInfo.capital[0],
            region : countryInfo.region,
            population : countryInfo.population,
            currencies : countryInfo.currencies,
            languages : countryInfo.languages
        };
        res.writeHead(200,{"Content-Type" : "application/json"});
        res.write(JSON.stringify(result));
        res.end();
        return;
    }
    res.writeHead(404,{'Content-Type':'application/json'});
    res.write(JSON.stringify({error:"Invalid route"}));
    res.end();
});

const PORT = process.env.PORT || 4000;
server.listen(PORT,()=>{
    console.log("Server running at ON PORT ${PORT}");
})
