const fs = require('fs');
const path = require('path');

class readwritejson {
    // Function to read JSON data from a file
    async readJSONFile(fileName) {
      
        const filePath = await this.getFileName(fileName);
        console.log("filepathin rad " + filePath)
        if (fs.existsSync(filePath)) {
            const jsonData = fs.readFileSync(filePath, 'utf-8');
           
            console.log("daataaa" +jsonData)
            return JSON.parse(jsonData)
          
        }
        return []; // Return an empty array if the file doesn't exist
    }

    async getFileName(fileName) {
        const relativeDirPath = path.join(process.cwd(), 'utilities', 'results');
        const fileName1 = `quotedetails_${fileName}.json`;
        const filePath = path.join(relativeDirPath, fileName1);
        console.log("file path in get filename  " + filePath);
        return filePath;
    }

    // Function to write JSON data to a file
    async writeJSONFile(fileName, dataNew) {
        try{
        const filePath = await this.getFileName(fileName);

        console.log("check : " + JSON.stringify(dataNew))
        console.log("check1 : " +filePath)
        const relativeDirPath = path.dirname(filePath);
        console.log("check2 : " +relativeDirPath)
        console.log("file path : " + filePath)
        fs.mkdirSync(relativeDirPath, { recursive: true });
        fs.writeFileSync(filePath, JSON.stringify(dataNew, null, 2));
        }

        catch(error)
        {
        console.log("error in writing file " + error)
        }

    }

    async writeJSONFileAppend(fileName, newData) {      

        try{
        //const filePath = await this.getFileName(fileName);
        const existingData = await this.readJSONFile(fileName);
        for(let key in newData){
            console.log("key" + `${key}` + key);
            existingData[key]=newData[key]
        }
        
        console.log("new data" + JSON.stringify(newData));
        console.log("new data1" + JSON.stringify(existingData));
        // Write updated data back to JSON file
        await this.writeJSONFile(fileName, existingData);
       
    }

    catch(error)
    {
    console.error('Error writing to file:', error);
    }
}
}

module.exports = readwritejson;
