import { useEffect, useState } from "react";
import "./App.css";
import {
  useQuery,
  // useMutation,
  // useQueryClient,
  queryOptions,
  // useIsFetching,
  useMutation,
  useQueryClient,
  useMutationState,
  usePrefetchQuery,
  // keepPreviousData,
} from "@tanstack/react-query";

function groupOptions(id) {
  return queryOptions({
    queryKey: ["getData", id],
    queryFn: (data) => {
      // console.log("data", data);
      return fetch("http://localhost:3000/api/getAllData").then((res) =>
        res.json()
      );
    },
    // staleTime: 5 * 1000,
    // enabled:true, // با refetch کار میکنه
    // refetchOnWindowFocus:true,
    // retry:10, //true,false,(failureCount, error) => ...
    // retryDelay:1000, //(attemptIndex)=>...
    // placeholderData:{message:0}, // keepPreviousData , (previousData, previousQuery)=>... ,
    // initialData: { message: 0 }, // ()=>...
  });
}

function GetData() {
  const queryClient = useQueryClient();
  queryClient.prefetchQuery({
    queryKey: ["getData"],
    queryFn: () => {
      // console.log("data", data);
      return fetch("http://localhost:3000/api/getAllData").then((res) =>
        res.json()
      );
    },
  });
  const data = useQuery(groupOptions(1));

  console.log(data);

  const mutation = useMutation({
    mutationKey: ["postData"],
    mutationFn: (value) =>
      fetch("http://localhost:3000/api/getAllData", {
        method: "POST",
        headers: {
          "content-type": "alication/json",
        },
        body: JSON.stringify(value),
      }),
    // onSuccess: (data,variables) => {
    //   queryClient.setQueryData(["getData"], data);
    //   // queryClient.setQueryData(["getData"], (oldData)=>...);
    // },
    // onMutate:async()=>{
    //   // لغو Refetchهای در حال انجام
    // await queryClient.cancelQueries({ queryKey: ['getData'] });
    // // ذخیره حالت قبلی
    // const previousTodos = queryClient.getQueryData(['getData']);
    // // به‌روزرسانی خوش‌بینانه
    // queryClient.setQueryData(['getData'], (old) => ({message:0}));
    // // بازگشت context برای rollback
    // return { previousTodos };
    // }
    // onError: (err, newTodo, context) => {
    //   // در صورت خطا، بازگشت به حالت قبلی
    //   queryClient.setQueryData(["getData"], context.previousTodos);
    // },
    // onSettled:()=>{...}
    // retry:3,
  });

  return (
    <button
      onClick={async () => {
        // const data = mutation.mutate(0);
        // const asyncData = await mutation.mutateAsync(0);
        // queryClient.invalidateQueries(); // غیرفعال کردن تمام Queries در کش
        queryClient.invalidateQueries({
          queryKey: ["getData"],
          // exact: true, //false
          // predicate: (query) => query.queryKey[0] === "todos",
        }); // غیرفعال کردن تمام Queries که کلیدشان با 'getData' شروع می‌شود
      }}
    >
      Click
    </button>
  );

  // useEffect(() => {
  //   fetch("http://localhost:3000/api/getAllData")
  //     .then((res) => res.json())
  //     .then((data) => console.log(data));
  // }, []);
  // const isFetching = useIsFetching();
  // console.log("isFetching", isFetching);
}

function App() {
  const variables = useMutationState({
    filters: { mutationKey: ["postData"], status: "pending" },
    select: (mutation) => mutation.state.variables,
  });
  return (
    <>
      <GetData />
    </>
  );
}

export default App;
