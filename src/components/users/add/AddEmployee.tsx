import {
    Box,
    Step,
    StepDescription,
    StepIcon,
    StepIndicator,
    StepNumber,
    StepSeparator,
    StepStatus,
    StepTitle,
    Stepper,
    useSteps,
} from '@chakra-ui/react'
import "../../../assets/css/form.css"

// import Demande from './employee/Demande';
import Details from "./employee/Details";
import Contracts from "./employee/NewContract";
import User from "./employee/User";
import { useState } from 'react';

const steps = [
    { title: 'First', description: 'User', locked: false },
    { title: 'Second', description: 'Contract', locked: false },
    { title: 'Last', description: 'Informations', locked: false },
]

function Example() {
    const [olddata, setData] = useState({})

    const { activeStep, setActiveStep } = useSteps({
        index: 0,
        count: steps.length,
    })

    let [done, setDone] = useState(0);

    const next = (newdata: any) => {
        setActiveStep((prev) => prev + 1);
        let dataToPush = { ...olddata, ...newdata }
        if (JSON.stringify(dataToPush) !== JSON.stringify(olddata)) {
            setData(dataToPush)
            setDone(done + 1)
        }
    };

    const prev = () => {
        setActiveStep((prev) => prev - 1);
    };

    return (
        <Box className="dmli-page">
            <Box className='container container-form'>
                <Box className="row ">
                    <Box className="custom col-md-12">
                        <h4 className="card-title"><center>Add Employees</center></h4>
                    </Box>
                    <Box className="custom col-md-12">
                        <Stepper size='lg' index={activeStep}>
                            {steps.map((step, index) => (
                                <Step key={index}>
                                    <StepIndicator onClick={() => {
                                        if (index <= done) {
                                            console.log('index ==', index)
                                            setActiveStep(index); olddata
                                        }
                                    }
                                    } style={{ cursor: "pointer" }}>
                                        <StepStatus
                                            complete={<StepIcon />}
                                            incomplete={<StepNumber />}
                                            active={<StepNumber />}
                                        />
                                    </StepIndicator>

                                    <Box flexShrink='0'>
                                        <StepTitle>{step.title}</StepTitle>
                                        <StepDescription>{step.description}</StepDescription>
                                    </Box>

                                    <StepSeparator />
                                </Step>

                            ))}
                        </Stepper>

                        {activeStep === 0 && (
                            <>
                                <User actions={next} prevdata={olddata} />

                            </>
                        )}

                        {activeStep === 1 && (
                            <>
                                <Contracts prevs={prev} actions={next} prevdata={olddata} />
                            </>
 
                        )}

                        {activeStep === 2 && (
                            <>
                                <Details prevs={prev} prevdata={olddata} />
                            </>
                        )}
                        
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Example;