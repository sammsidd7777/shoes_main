import React, { useEffect, useState } from "react";
import {
  Container,
  Button,
  Form,
  Table,
  Pagination,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarAdmin from "./componentAdmin/Navbar";
import { useGetAllProductsQuery } from "../../RTK/service/ProductService";
import ProductForm from "./Addproduct";

const ProductList = () => {
  const { data: productList, isLoading, isSuccess, isError, error } =
    useGetAllProductsQuery();

  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddProduct,setIsAddProduct]=useState(false);

  // Fetch products when query is successful
  useEffect(() => {
    if (isSuccess && productList?.message) {
      setProducts(productList.message);
    }
  }, [isSuccess, productList]);

  // Filter products by search query
  const filteredProducts = products.filter((prod) =>
    prod.productName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredProducts.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredProducts.length / recordsPerPage);


  const onClose =()=>{
    setIsAddProduct(false)
  }

  return (
    <>
      <Container className="my-4">
        <h3 className="mb-4">Product List</h3>

        <div className="p-3 bg-white rounded shadow-sm">
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
            <h5 className="mb-2">Manage Products</h5>
            <div className="d-flex gap-2">
              <Form.Control
                type="text"
                placeholder="Search Products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <Button variant="dark" onClick={()=>setIsAddProduct(true)}>+ Add Product</Button>
            </div>
          </div>

          {/* Loading / Error States */}
          {isLoading && <h5 className="text-center my-4">Loading...</h5>}
          {isError && (
            <h5 className="text-center text-danger my-4">
              {error?.data?.message || "Failed to fetch products"}
            </h5>
          )}

          {/* Table */}
          {!isLoading && !isError && (
            <Table hover bordered responsive className="mb-3">
              <thead className="table-light">
                <tr>
                  <th>Sl.No</th>
                  <th>Product Name</th>
                  <th>Brand</th>
                  <th>Type</th>
                  <th>Gender</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.length > 0 ? (
                  currentRecords.map((prod, index) => (
                    <tr key={prod._id || index}>
                      <td>{indexOfFirstRecord + index + 1}</td>
                      <td>{prod.productName}</td>
                      <td>{prod.brand || "-"}</td>
                      <td>{prod.productCategory || "-"}</td>
                      <td>{prod.gender || "-"}</td>
                      <td>₹{prod.productPrice?.toLocaleString("en-IN")}</td>
                      <td>
                       
                        <Button size="sm" variant="outline-danger">
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center text-muted">
                      📦 No Products Found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}

          {/* Pagination Footer */}
          {!isLoading && filteredProducts.length > 0 && (
            <div className="d-flex justify-content-between align-items-center flex-wrap">
              <div className="d-flex align-items-center gap-2">
                Records per page:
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
                  onClick={() =>
                    setCurrentPage((p) => Math.min(p + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                >
                  Next »
                </Pagination.Next>
              </Pagination>
            </div>
          )}
        </div>
      </Container>
      {isAddProduct && <ProductForm onClose={onClose } />}
    </>
  );
};

export default ProductList;
