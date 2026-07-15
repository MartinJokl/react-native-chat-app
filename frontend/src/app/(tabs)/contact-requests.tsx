import { Link, useFocusEffect } from "expo-router"
import { useState } from "react";
import { ContactRequest, ContactRequests } from "@/types/contact-request";
import { fetchAuthenticated } from "@/utils/fetch";
import ContactRequestForMe from "@/components/ContactRequestForMe";
import ContactRequestFromMe from "@/components/ContactRequestFromMe";
import { Text } from "react-native";
import { globalStyles } from "@/styles/global";


export default function ContactRequestsPage() {
  const [contactRequests, setContactRequests] = useState<ContactRequests | null>(null);

  useFocusEffect(() => {
    async function fetchData() {
      const response = await fetchAuthenticated<ContactRequests>("/api/contact-requests");
      if (response.successful) {
        setContactRequests(response.data);
        return;
      }
    }
    fetchData();
  })

  async function deleteRequest(id: number) {
    setContactRequests({
      fromMe: contactRequests!.fromMe.filter(request => request.requestId !== id),
      forMe: contactRequests!.fromMe.filter(request => request.requestId !== id)
    })
    
    await fetchAuthenticated(`/api/contact-requests/${id}`, "DELETE");
  }
  
  if (contactRequests === null) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }
  return (
    <>
      <Text style={globalStyles.subTitle}>Requests for you:</Text>
      {contactRequests.forMe.map((request: ContactRequest) => (
        <ContactRequestForMe key={request.requestId} request={request} deleteRequest={deleteRequest} />
      ))}
      {contactRequests.forMe.length === 0 && (
        <Text style={globalStyles.centeredText}>
          No one sent you a request.
        </Text>
      )}

      <Text style={[globalStyles.subTitle, { marginTop: 32 }]}>Your requests:</Text>
      {contactRequests.fromMe.map((request: ContactRequest) => (
        <ContactRequestFromMe key={request.requestId} request={request} deleteRequest={deleteRequest} />
      ))}
      {contactRequests.fromMe.length === 0 && (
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