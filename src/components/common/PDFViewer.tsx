import React from "react";
import CDD from "../../assets/pdf/CDD.pdf"
import CDI from "../../assets/pdf/CDI.pdf"
import Contract from "../../assets/pdf/contract.pdf"

const PDFViewer = (props:any) => {

    const PDF = {
        CDD: CDD,
        CDI:CDI,
        contract:Contract
    }

    return (
        <div className="popup">
            <div className="popup-inner">
                {props.file == undefined || props.file == null ?(
                    <>
                    <center><h4>This person has no Contract</h4></center>
                    </>
                ):(
                    <iframe src={PDF[props.file]} width="100%" height="350px" />
                    )}
                
               
                    <button type="button" onClick={() => props.setOpenPDF(false)}>Close</button>

            </div>
        </div>
    );
};

export default PDFViewer;