// frontend/src/api/graphql.js
import axios from "axios";

const GRAPHQL_URL = "http://localhost:4000/";

export const gqlRequest = async (query, variables = {}) => {
  const { data } = await axios.post(GRAPHQL_URL, {
    query,
    variables,
  });

  if (data.errors) {
    throw new Error(data.errors[0].message);
  }

  return data.data;
};