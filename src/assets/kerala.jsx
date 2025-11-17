import Keralaplace from "./keralaplace";


export const Kerala = () => {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          backgroundColor: "#054036ff",
          color: "white",
          padding: "10px",
        }}
      >
        <h1>Kerala Tourism</h1>
      </div>

      
      <div
        style={{
          backgroundColor: "#e0f2f1",
          padding: "15px",
          marginTop: "10px",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ color: "#00695c" }}>Kerala Traditions</h2>
        <p>• Onam – The grand harvest festival of Kerala</p>
        <p>• Kathakali – Classical dance with colourful makeup and costumes</p>
        <p>• Mohiniyattam – Traditional graceful dance performed by women</p>
        <p>• Theyyam – Ritual art form performed in temples</p>
        <p>• Temple Festivals – Elephants, chenda melam, and processions</p>
        <p>• Traditional Kerala Sadhya – Banana leaf meals during festivals</p>
        <p>• Ayurveda Practices – Herbal treatments & massages</p>
        <img src="./untitled-5.jpg" alt="" />
      </div>
       <Keralaplace/>
      </>
     
     

      
      
    
  );
};

export default Kerala ;