import React, { useState } from "react";
import {
  Container,
  Table,
  Form,
  Button,
  Pagination,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarAdmin from "./componentAdmin/Navbar";
import { useGetAllCustomersQuery } from "../../RTK/service/AuthService";

const CustomerList = () => {
  const { data, isLoading, isError, error } = useGetAllCustomersQuery();


  const customers = data?.data || [];

  // pagination
   // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);


  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = customers.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(customers.length / recordsPerPage);



  console.log(currentRecords,customers,"currentRecords")
  const handleDeleteCustomer = (id) => {
    console.log("Delete customer:", id);
  };

  return (
    <>
      <Container className="my-4">
        <h3 className="mb-4">Customer List</h3>

        <div className="p-3 bg-white rounded shadow-sm">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
            <h5 className="mb-2">Manage Customer</h5>
            <Form.Control type="text" placeholder="Search" style={{ width: "200px" }} />
          </div>

          {/* Table */}
          <Table hover bordered responsive className="mb-3">
            <thead className="table-light">
              <tr>
                <th>Sl.No</th>
                <th>User Code</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan="7" className="text-center">
                    Loading...
                  </td>
                </tr>
              )}

              {isError && (
                <tr>
                  <td colSpan="7" className="text-center text-danger">
                    {error?.data?.message || "Something went wrong"}
                  </td>
                </tr>
              )}

              {!isLoading && currentRecords?.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    📄 No Records Found.
                  </td>
                </tr>
              )}

              {!isLoading  &&
                currentRecords.map((cust, index) => (
                  <tr key={cust._id || index}>
                    <td>{indexOfFirstRecord + index + 1}</td>
                    <td>{cust._id}</td>
                    <td>{cust.name}</td>
                    <td>{cust?.email}</td>
                    <td>{cust.phone}</td>
                    <td>
                      {cust.createdAt
                        ? new Date(cust.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDeleteCustomer(cust._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="d-flex align-items-center gap-2">
              Record Per Page:
              <Form.Select
                size="sm"
                style={{ width: "80px" }}
                value={recordsPerPage}
                onChange={(e) => {
                  setRecordsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </Form.Select>
            </div>

            <Pagination className="mb-0">
              <Pagination.Prev
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
              >
                « Previous
              </Pagination.Prev>

              {[...Array(totalPages).keys()].map((num) => (
                <Pagination.Item
                  key={num + 1}
                  active={num + 1 === currentPage}
                  onClick={() => setCurrentPage(num + 1)}
                >
                  {num + 1}
                </Pagination.Item>
              ))}

              <Pagination.Next
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next »
              </Pagination.Next>
            </Pagination>
          </div>
        </div>
      </Container>
    </>
  );
};

export default CustomerList;
