import * as React from "react";
import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box } from "@mui/material";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import { getPayment } from "../api/payment";
import { useSelector } from "react-redux";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border 
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function Acknowledgement() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getPayment();
        setRows(result || []);
        console.log(rows)
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Box
      sx={{
        width: "100%",
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        p: 3,
        alignItems: "center",
        boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Box sx={{ width: "100%", textAlign: "center", mb: 0, mt: 2 }}>
        <Typography variant="h5"  sx={{ textDecoration: "underline", mb: 2 }} >Pay Registration Fee</Typography>
        <Typography variant="body1" color="error" >
          If you have already paid the fee and status is not reflected in the
          portal then please click on verify payment button.
        </Typography>
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        {loading ? (
          <CircularProgress />
        ) : error ? (
          <Typography color="error">Error: {error}</Typography>
        ) : rows.length === 0 ? (
          <Typography>No payments found.</Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 700 }} aria-label="payment table">
              <TableHead>
                <TableRow>
                  <StyledTableCell>Payment ID</StyledTableCell>
                  <StyledTableCell>Initiated Date</StyledTableCell>
                  <StyledTableCell>Amount</StyledTableCell>
                  <StyledTableCell>Status</StyledTableCell>
                  <StyledTableCell>Via</StyledTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {rows.map((row, index) => (
                  <StyledTableRow key={index}>
                    <StyledTableCell>{row.id}</StyledTableCell>
                    <StyledTableCell>
                      {new Date(row.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </StyledTableCell>
                    <StyledTableCell>₹ {row.amount}</StyledTableCell>
                    <StyledTableCell
                      sx={{
                        color:
                          row.payment_state === "paid"
                            ? "green"
                            : row.payment_state === "invalid"
                            ? "red"
                            : "gray",
                        fontWeight: "bold",
                      }}
                    >
                      {row.payment_state.toUpperCase()}
                    </StyledTableCell>
                    <StyledTableCell>{row.payment_method}</StyledTableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Box>
  );
}
