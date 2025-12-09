import "@ant-design/v5-patch-for-react-19";
import React, { useState } from "react";
import { Card, Tag, Button, Select, Modal, DatePicker, Form, Input } from "antd";
import { nanoid } from "nanoid";
import moment from "moment";
import { DeleteFilled, MoreOutlined } from "@ant-design/icons";
import useJobtracker from "./zustand/useJobtracker";

const App = () => {
  const statusColors = {
    applied: "cyan",
    interview: "orange",
    offered: "green",
    rejected: "red",
  };

  const { jobList, addJobList, updateStatus, deleteStatus } = useJobtracker();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  const handleForm = (values) => {
    const newJob = {
      ...values,
      id: nanoid(),
      date: moment(values.date).format("DD/MM/YYYY"),
    };
    addJobList(newJob);
    setOpen(false);
    form.resetFields();
  };

  const applied = jobList.filter((job) => job.status === "applied");
  const interview = jobList.filter((job) => job.status === "interview");
  const offered = jobList.filter((job) => job.status === "offered");
  const rejected = jobList.filter((job) => job.status === "rejected");

  return (
    <div className="w-full flex justify-center min-h-screen p-8 bg-gradient-to-r from-purple-50 to-pink-50">
      <div className="bg-white mx-auto p-6 rounded-2xl shadow-2xl w-11/12 lg:w-10/12">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-800">Job Tracker</h1>
          <Button type="primary" size="large" className="bg-gradient-to-r from-purple-500 to-indigo-500 border-0 shadow-lg" onClick={() => setOpen(true)}>
            Add New
          </Button>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Applied", count: applied.length, color: "bg-cyan-100", text: "text-cyan-700" },
            { title: "Interview", count: interview.length, color: "bg-orange-100", text: "text-orange-700" },
            { title: "Offered", count: offered.length, color: "bg-green-100", text: "text-green-700" },
            { title: "Rejected", count: rejected.length, color: "bg-red-100", text: "text-red-700" },
          ].map((item) => (
            <div key={item.title} className={`${item.color} p-5 rounded-xl flex flex-col items-center shadow-md`}>
              <h2 className={`text-2xl font-semibold ${item.text}`}>{item.title}</h2>
              <p className={`text-4xl font-bold mt-2 ${item.text}`}>{item.count}</p>
            </div>
          ))}
        </div>

        <hr className="border-gray-300 mb-8" />

        {/* Job Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobList.map((job) => (
            <Card
              key={job.id}
              className="rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
              title={<span className="text-xl font-bold text-gray-800">{job.companyname.toUpperCase()}</span>}
              extra={<MoreOutlined className="cursor-pointer text-gray-400" />}
              actions={[
                <DeleteFilled
                  key="delete"
                  className="text-red-500 text-xl hover:text-red-600 transition-colors"
                  onClick={() => deleteStatus(job.id)}
                />,
              ]}
            >
              <h2 className="text-lg font-semibold text-gray-700 mb-2">{job.jobtitle}</h2>
              <div className="flex justify-between text-gray-500 mb-3">
                <span>{job.Location}</span>
                <span>{job.date}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <Tag color={statusColors[job.status]} className="px-3 py-1 font-medium rounded-full">
                  {job.status.toUpperCase()}
                </Tag>
                <Select
                  value={job.status}
                  onChange={(value) => updateStatus(job.id, value)}
                  className="w-32"
                  options={[
                    { value: "applied", label: "Applied" },
                    { value: "interview", label: "Interview" },
                    { value: "offered", label: "Offered" },
                    { value: "rejected", label: "Rejected" },
                  ]}
                />
              </div>
              <a href={job.url} target="_blank" className="text-indigo-600 font-medium underline hover:text-indigo-800">
                {job.url}
              </a>
            </Card>
          ))}
        </div>

        {/* Modal */}
        <Modal footer={null} open={open} onCancel={handleClose} title={<span className="font-bold text-xl">Add New Job</span>}>
          <Form layout="vertical" form={form} onFinish={handleForm}>
            <Form.Item label="Company Name" name="companyname" rules={[{ required: true }]}>
              <Input placeholder="Company Name" />
            </Form.Item>
            <Form.Item label="Job Title" name="jobtitle" rules={[{ required: true }]}>
              <Input placeholder="Job Title" />
            </Form.Item>
            <Form.Item label="Location" name="Location" rules={[{ required: true }]}>
              <Input placeholder="Location" />
            </Form.Item>
            <Form.Item label="Application Date" name="date" rules={[{ required: true }]}>
              <DatePicker className="!w-full" />
            </Form.Item>
            <Form.Item label="Status" name="status" rules={[{ required: true }]}>
              <Select
                placeholder="Select job status"
                options={[
                  { value: "applied", label: "Applied" },
                  { value: "interview", label: "Interview" },
                  { value: "offered", label: "Offered" },
                  { value: "rejected", label: "Rejected" },
                ]}
              />
            </Form.Item>
            <Form.Item label="Job URL" name="url" rules={[{ required: true }]}>
              <Input placeholder="Job link (URL)" />
            </Form.Item>
            <Button type="primary" htmlType="submit" size="large" className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 border-0 shadow-md hover:shadow-lg">
              Submit
            </Button>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default App;
