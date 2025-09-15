import React from 'react';
import { Progress } from 'antd'

const Analytics = ({allTransaction}) => {

    // Category
    const categories = ['salary','food','movie','grocery','bills','medical']

    const totalTranscation = allTransaction.length
    const totalIncome = allTransaction.filter(transcation => transcation.type === 'income')
    const totalExpense = allTransaction.filter(transcation => transcation.type === 'expense')
    const totalIncomePercent = (totalIncome.length/totalTranscation) *100
    const totalExpensePercent = (totalExpense.length/totalTranscation)*100

    // total turnover
    const totalTurnover = allTransaction.reduce(
        (acc,transcation) => acc + transcation.amount,0
    );

    const totalIncomeTurnover = allTransaction.filter(
        (transcation) => transcation.type === 'income'
     ).reduce((acc,transcation)=> acc+transcation.amount,0)

    const totalExpenseTurnover = allTransaction.filter(
        (transcation) => transcation.type === 'expense'
     ).reduce((acc,transcation)=> acc+transcation.amount,0)

     const totalIncomeTurnoverPercent = (totalIncomeTurnover/totalTurnover) *100
     const totalExpenseTurnoverPercent = (totalExpenseTurnover/totalTurnover) *100
  return (
    <>
    <div className='row m-3'>
      <div className="col-md-3">
        <div className="card">
            <div className="card-header">
                Total Transaction : {totalTranscation}
            </div>
            <div className="card-body">
                <h5 className='text-success'>Income Transactions: {totalIncome.length}</h5>
                <h5 className='text-danger'>Expense Transactions :{totalExpense.length}</h5>
                <div>
                    <Progress type='circle' strokeColor={'green'} className='mx-2' percent={totalIncomePercent.toFixed(0)}/>
                    <Progress type='circle' strokeColor={'red'} className='mx-2' percent={totalExpensePercent.toFixed(0)}/>
                </div>
            </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card">
            <div className="card-header">
                Total Turnover : {totalTurnover}
            </div>
            <div className="card-body">
                <h5 className='text-success'>Income: {totalIncomeTurnover}</h5>
                <h5 className='text-danger'>Expense :{totalExpenseTurnover}</h5>
                <div>
                    <Progress type='circle' strokeColor={'green'} className='mx-2' percent={totalIncomeTurnoverPercent.toFixed(0)}/>
                    <Progress type='circle' strokeColor={'red'} className='mx-2' percent={totalExpenseTurnoverPercent.toFixed(0)}/>
                </div>
            </div>
        </div>
      </div>
   
        <div className="col-md-3">
            <h4>Categorywise expense</h4>
            {
                categories.map(category =>{
                    const amount = allTransaction.filter(transcation => transcation.type === 'expense' && transcation.category === category).reduce((acc,transcation)=> acc + transcation.amount,0);
                    return(
                        amount > 0 && (
                        <div className="card">
                            <div className="card-body">
                                <h5>{category}</h5>
                                <Progress percent={((amount/totalExpenseTurnover)*100).toFixed(0)}/>
                            </div>
                        </div>)
                    )
                })
            }
        </div>
        <div className="col-md-3">
            <h4>Categorywise Income</h4>
            {
                categories.map(category =>{
                    const amount = allTransaction.filter(transcation => transcation.type === 'income' && transcation.category === category).reduce((acc,transcation)=> acc + transcation.amount,0);
                    return(
                        amount > 0 && (
                        <div className="card">
                            <div className="card-body">
                                <h5>{category}</h5>
                                <Progress percent={((amount/totalIncomeTurnover)*100).toFixed(0)}/>
                            </div>
                        </div>)
                    )
                })
            }
        </div>
        </div>
    </>
  )
}

export default Analytics
