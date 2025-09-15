import React,{useState , useEffect} from 'react';
import {Form, Input, Modal, Select, Table, DatePicker} from 'antd';
import { UnorderedListOutlined,AreaChartOutlined , EditOutlined , DeleteOutlined } from '@ant-design/icons'
import Layout from '../components/Layout/Layout'
import api from '../api/axiosInstance';
import moment from 'moment';
import './register.css'
import Analytics from '../components/Analytics';
const { RangePicker } = DatePicker;

const HomePage = () => {
    const[showModal,setShowModal] = useState(false);
    const[allTransaction, setAllTransaction] = useState([]);
    const [frequency, setFrequency] = useState('7');
    const [selectedDate,setSelectedDate]= useState([]);
    const [viewData,setViewData] = useState('table');
    const [editable,setEditable] = useState(null)

    // table data
    const columns =[
        {
            title : 'Date',
            dataIndex:'date',
            render : (text)=><span>{moment(text).format("YYYY-MM-DD")}</span>
        },
        {
            title : 'Amount',
            dataIndex:'amount'
        },
        {
            title:'Type',
            dataIndex:'type'
        },
        {
            title : 'Category',
            dataIndex:'category'
        },
        {
            title : 'Description',
            dataIndex:'description'
        },
        {
            title : 'Action',
            render : (text, record) => (
                <div>
                    <EditOutlined onClick={()=>{
                        setEditable(record)
                        setShowModal(true)
                    }}/>
                    <DeleteOutlined className='mx-2' onClick={()=>{
                        deletehandler(record)
                    }}/>
                </div>
            )
        }
    ]

    
    // getall transaction
    
    useEffect(()=>{
        const getAllTransactions = async () =>{
            try {
                const user = JSON.parse(localStorage.getItem('user'))
                const res = await api.post('/transcations/get-transaction',{userid:user._id , frequency,selectedDate})
                setAllTransaction(res.data)
                console.log(res.data)
            } catch (error) {
                console.log(error);
                
                alert("Fetching get failed")
                
            }
        };
        getAllTransactions();
    },[frequency, selectedDate])
    


    // deletehandler
    const deletehandler = async(record) => {
        try {
           await api.post('/transcations/delete-transaction',{transactionId:record._id})
           window.location.reload(false)
        } catch (error) {
            console.log(error);
            alert('Delete Failed')
            
        }
    }

    // form handling 
    const handleSubmit = async (values)=>{
        try{
            const user = JSON.parse(localStorage.getItem('user'))
            if(editable){
                await api.post('/transcations/edit-transaction',
                    {payload:{...values,userId:user._id},transactionId:editable._id})
                alert('Transaction Updated sucessfully')
            }else{
                await api.post('/transcations/add-transaction',{userid:user._id,...values})
            alert('Transaction added sucessfully')
            }
            setShowModal(false);
            setEditable(null);
            window.location.reload(false)
        }
        catch(error){
            alert('Failed to add transaction    ')
        }
        
    }
  return (
    <>
    <Layout>
        <div className="filters">
            <div>
                <h6>Select Frequency</h6>
                <Select value={frequency} onChange={(values)=> setFrequency(values)}>
                    <Select.Option value="7">LAST 1 Week</Select.Option>
                    <Select.Option value="30">LAST 1 Month</Select.Option>
                    <Select.Option value="365">LAST 1 Year</Select.Option>
                    <Select.Option value="custom">Custom</Select.Option>
                </Select>
                {frequency === "custom" && 
                <RangePicker 
                value={selectedDate} 
                onChange={(values)=> setSelectedDate(values)}
                />}
            </div>
            <div className='switch-icon'>
                    <UnorderedListOutlined className={`mx-2  ${viewData==='table' ? 'active-icon': 'inactive-icon'} `} onClick={()=> setViewData('table')}/>
                    <AreaChartOutlined className={`mx-2 ${viewData==='analytics' ? 'active-icon': 'inactive-icon'} `} onClick={()=>setViewData('analytics')}/>

                </div>
            <div>
                <button className='btn btn-primary' onClick={()=> setShowModal(true)}>Add New</button>
                 </div>
        </div>
        <div className="content">
            {viewData === 'table' ? <Table columns={columns} dataSource={allTransaction} />: <Analytics allTransaction ={allTransaction}/> }
            
        </div>
        <Modal title={editable ? 'Edit Transaction':'Add Transcation'}
         open={showModal} 
         onCancel={()=> setShowModal(false)}
         footer={false}
         >
           <Form layout='vertical' onFinish={handleSubmit} initialValues={editable}>
            <Form.Item label="Amount" name = "amount">
                <Input type='number'/>
            </Form.Item>
            <Form.Item label="Type" name = "type">
                <Select>
                    <Select.Option value="income">Income</Select.Option>
                    <Select.Option value="expense">Expense</Select.Option>
                </Select>
            </Form.Item>
            <Form.Item label="Category" name = "category">
                <Select>
                    <Select.Option value="salary">Salary</Select.Option>
                    <Select.Option value="food">Food</Select.Option>
                    <Select.Option value="movie">Movie</Select.Option>
                    <Select.Option value="grocery">Grocery</Select.Option>
                    <Select.Option value="bills">Bills</Select.Option>
                    <Select.Option value="medical">Medical</Select.Option>
                </Select>
            </Form.Item>
          
            <Form.Item label="Description" name = "description">
                <Input type='text'/>
            </Form.Item>
            <Form.Item label="Date" name = "date">
                <Input type='date'/>
            </Form.Item>
            <div className="d-flex justify-content-end">
                <button type='submit' className='btn btn-primary'>SAVE</button>
            </div>

            </Form> 
        </Modal>
    </Layout>
      
    </>
  )
}

export default HomePage
