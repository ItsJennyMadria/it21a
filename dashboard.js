  //to create a class for the line chart
class LineChart {
    constructor(canvasId,dataUrl){
      this.canvasId = canvasId;
      this.dataUrl = dataUrl;
      this.chart = null; //to check if there is an existing chart
    }

    //to render the chart
    renderChart(data){
      const ctx = document.getElementById(this.canvasId).getContext("2d");

      this.chart = new Chart(ctx, {
        type:"line",
        data: {
          //It consists of labels (Which are a representation of increments when it comes to looping through data)
          labels: data.labels,
          datasets:[{
            label:"Monthly Data",
            //this consit of data points
            data:data.values,
            borderwidth:1
          }]
        },

        //to customize the chart
        options: {
          scales:{
            y:{
              beginAtZero:true
            }
          }
        }
      });
    }

    //to fetch data from the JSON file
    async fetchData(){
      try{
        const response = await fetch(this.dataUrl);

        if (!response.ok) throw new Error('Failed to load data: $(response.statusText)');

        //to parse the JSON data
        const data = await response.json();
        return data;

        //to handle errors
      } catch(error){
          console.error("Error fetching data:", error);
          return null;
      }
    }

    //to initialize the chart
    async init(){
      const data = await this.fetchData();
      if(data){
          this.renderChart(data);
        }
    }
}

//abstracting the initialization logic (to simplify outputs for easier implementation)
document.addEventListener("DOMContentLoaded", ()=>{
    const chart = new LineChart("linechart", "linedata.json");
    chart.init();
});


class radarChart{
    constructor(canvasId,dataUrl){
        this.canvasId = canvasId;
        this.dataUrl = dataUrl;
        this.chart = null;
    }

    renderChart(data){
        const ctx = document.getElementById(this.canvasId).getContext("2d");

        this.chart = new Chart(ctx,{
            type:"radar",
            data:{
                //Labels
                labels:data.labels,
                //Datasets
                datasets: data.datasets
            },
            options:{
                responsive: true,
                plugins:{
                    legend:{
                        position:"top"
                    },
                    title:{
                        display:true,
                        text:"Radar Chart"
                    }
                },
                scales:{
                    r:{
                        angleLines:{display:true},
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                }
            }
        });
    }
//Fetch data from the provided URL
    async fetchData(){
        try{
            const response = await fetch(this.dataUrl);
            if(!response.ok) throw new Error(`Failed to load data: ${response.statusText}`);

            const data = await response.json();
            return data;
        } catch(error){
            console.error("Error fetching data: ", error);
            return null;
        }
    }
//Initialize the chart
    async init(){
        const data = await this.fetchData();
        if(data) this.renderChart(data);
    }
}

document.addEventListener("DOMContentLoaded",()=>{
    const chart = new radarChart("radarChart","radarData.json");
    chart.init();
});