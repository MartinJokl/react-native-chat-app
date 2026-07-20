import { Link, useFocusEffect } from "expo-router"
import { ContactRequest, ContactRequests } from "@/types/contact-request";
import { fetchAuthenticated, queryAuthenticated } from "@/utils/fetch";
import ContactRequestForMe from "@/components/ContactRequestForMe";
import ContactRequestFromMe from "@/components/ContactRequestFromMe";
import { Text } from "react-native";
import { globalStyles } from "@/styles/global";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export default function ContactRequestsPage() {
  const queryClient = useQueryClient()
  const { data: contactRequests, isPending, refetch } = useQuery({
    queryKey: ['contact-requests'],
    queryFn: () => queryAuthenticated<ContactRequests>("/api/contact-requests")
  })

  useFocusEffect(() => {
    refetch();
  })

  const { mutate: deleteRequest } = useMutation({
    mutationFn: (id: number) => fetchAuthenticated(`/api/contact-requests/${id}`, "DELETE"),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['contact-requests'] })
  });
  
  if (isPending) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }
  return (
    <>
      <Text style={globalStyles.subTitle}>Requests for you:</Text>
      {contactRequests?.forMe.map((request: ContactRequest) => (
        <ContactRequestForMe key={request.requestId} request={request} deleteRequest={deleteRequest} />
      ))}
      {contactRequests?.forMe.length === 0 && (
        <Text style={globalStyles.centeredText}>
          No one sent you a request.
        </Text>
      )}

      <Text style={[globalStyles.subTitle, { marginTop: 32 }]}>Your requests:</Text>
      {contactRequests?.fromMe.map((request: ContactRequest) => (
        <ContactRequestFromMe key={request.requestId} request={request} deleteRequest={deleteRequest} />
      ))}
      {contactRequests?.fromMe.length === 0 && (
        <>
          <Text style={globalStyles.centeredText}>
            You have not made any requests. 
          </Text>
          <Text style={globalStyles.centeredText}>
            Make a request <Link href="/add-contact" style={globalStyles.link}>here</Link>
          </Text>
        </>
      )}
    </>
  )
}