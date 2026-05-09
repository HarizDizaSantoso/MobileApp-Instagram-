import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { getItem } from "expo-secure-store";

const httpLink = new HttpLink({
  uri: "https://q200lj22-4000.asse.devtunnels.ms/",
});

const authLink = new SetContextLink(({ headers }) => {
  const token = getItem("token");
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
