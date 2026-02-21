import React, { useEffect, useState } from "react";
import { SlPeople } from "react-icons/sl";
import { FaFileContract } from "react-icons/fa";
import { FaExclamationCircle } from "react-icons/fa";
import { IoReloadCircle } from "react-icons/io5";
import "../../../assets/css/dashboard.css"
import isDateInThisWeek from '../../common/isDateInThisWeek'
import api from "../../../service";

const Cards = () => {

  const [user, setUser] = useState("")
  const [absence, setAbsence] = useState(0)
  const [contractEnd, setContractEnd] = useState("")
  const [contract, setContract] = useState("")
  let ignore = false;
  let i = 0;

  useEffect(() => {
    if (!ignore) {
      try {
        const data = api.getData(`api/users`);
        // Handle successful response
        if (data.status === 401) {
          console.log({ message: data.error });
        } else {
          data.then(
            res => {
              setUser(res["hydra:totalItems"])
            }
          )
        }
      } catch (error) {
        // Handle errors
        console.error('Error:', error);
      }

      try {
        const data = api.getData(`api/absences`);
        // Handle successful response
        if (data.status === 401) {
          console.log({ message: data.error });
        } else {
          data.then(
            res => {
              res["hydra:member"].forEach((item) => {
                const startDate = new Date(item.start);
                const endDate = new Date(item.finish);
                for (let current = startDate; current <= endDate; current.setDate(current.getDate() + 1)) {
                  if (isDateInThisWeek(current)) {
                    i += 1;
                  }
                }
              });
              setAbsence(i)
            }
          )
        }
      } catch (error) {
        // Handle errors
        console.error('Error:', error);
      }
      try {
        const data = api.getData(`api/contracts`);
        // Handle successful response
        if (data.status === 401) {
          console.log({ message: data.error });
        } else {
          data.then(
            res => {
              setContract(res["hydra:member"].filter(item => (new Date(item.finish) > new Date() || item.finish == undefined)).length)
              setContractEnd((res["hydra:member"].filter(item => (new Date(item.finish) < new Date() && item.new == false))).length)
            }
          )
        }
      } catch (error) {
        // Handle errors
        console.error('Error:', error);
      }
      ignore = true;
    }
  }, [])


  return (
    <>
      <div className="row" style={{ width: "97%" }}>
        <div className="col-xl-3 col-sm-4 mb-2">
          <div className="card text-white bg-primary o-hidden h-100">
            <div className="card-body">
              <div className="row" style={{ paddingTop: "2%" }}>
                <div className="col-9">Nb. Employees!
                  <span className="p">{user}</span></div>
                <div className="col-3"><SlPeople size={40} /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6 mb-2">
          <div className="card text-white bg-dark o-hidden h-100">
            <div className="card-body">
              <div className="row" style={{ paddingTop: "2%" }}>
                <div className="col-9">Nb.Contracts Actif!
                  <span className="p">{contract}</span>
                </div>
                <div className="col-3"><FaFileContract size={40} /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6 mb-2">
          <div className="card text-white bg-success o-hidden h-100">
            <div className="card-body">
              <div className="row" style={{ paddingTop: "2%" }}>
                <div className="col-9">Nb. Absence!
                  <span className="p">{absence}</span></div>
                <div className="col-3"><FaExclamationCircle size={40} /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6 mb-2">
          <div className="card text-white bg-danger o-hidden h-100">
            <div className="card-body">
              <div className="row" style={{ paddingTop: "3%" }}>
                <div className="col-9">nb. Contract Ended!
                  <span className="p">{contractEnd}</span></div>
                <div className="col-3"><IoReloadCircle size={40} /></div>
              </div>
            </div>
          </div>
        </div>
      </div >
    </>
  )

}

export default Cards;