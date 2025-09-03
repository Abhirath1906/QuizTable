"use client"
import React, { useState } from "react";
import Link from "next/link";
import { Layout, Input, Button, Table } from "antd";
import "./styles/global.css";

const { Header } = Layout;



export default function Home() {
  const [search, setSearch] = useState('');






  const cl = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Class",
      dataIndex: "class",
      key: "class"
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score"
    },
    {
      title: "Action",
      key: "action",
      render: (_, all) => (
        <Button onClick={() => alert(`Name: ${all.name}\nScore: ${all.score}`)}>
          View
        </Button>
      ),
    },
  ]


  const ds = [
    {
      key: "1",
      name: "Abhirath",
      class: "11",
      score: 100,
  
      
    },
    {
      key: "2",
      name: "Thorfinn",
      class: "12",
      score: 100
    },
    {
      key: "3",
      name: "Asta",
      class: "10",
      score: 85
    },
    {
      key: "4",
      name: "Araragi",
      class: "12",
      score: 90
    },
    {
      key: "5",
      name: "Subaru",
      class: "10",
      score: 85
    },
    {
      key: "6",
      name: "kaneki",
      class: "9",
      score: 83
    },
    {
      key: "7",
      name: "David Mar",
      class: "9",
      score: 82
    },
    {
      key: "8",
      name: "Eren",
      class: "12",
      score: 87
    },
    {
      key: "9",
      name: "Revy",
      class: "10",
      score: 81
    },
    {
      key: "10",
      name: "Aizen",
      class: "12",
      score: 100
    },
    {
      key: "11",
      name: "Ichigo",
      class: "9",
      score: 80
    },
    {
      key: "12",
      name: "Jojo",
      class: "11",
      score: 78
    },
    {
      key: "13",
      name: "Kaoruko",
      class: "10",
      score: 100
    },
    {
      key: "14",
      name: "Hikigaya",
      class: "11",
      score: 80
    },
    {
      key: "15",
      name: "Kurosawa",
      class: "10",
      score: 85
    },
  ]














  const handleSearch = () => {
    alert(search);





  };

  return (
    <div>
      <Layout>
        <Header className="layoutt">
          <h1 className="abby">AbbyRath</h1>

          <div className="HM">
            <Link href="/">Home</Link>

          </div>

          <div className="DivInput">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="inputt"
              placeholder="Type a text"

            />
            <Button onClick={handleSearch}>Enter</Button>
          </div>
        </Header>

      </Layout>



      <div style={{ padding: "10px", marginTop: "50px",backgroundColor:"black" }}>

        <h2>The table:</h2>
        <Table columns={cl} dataSource={ds} pagination={{ pageSize: 5 }} />

      </div>
    </div>
  )
}