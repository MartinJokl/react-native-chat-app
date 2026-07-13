import ContactDisplay from "@/components/ContactDisplay";

const contacts = [
  {
    displayName: "Pepa",
    userName: "pepa_48",
    id: 1
  },
  {
    displayName: "Gwendolin",
    userName: "sigmac",
    id: 2
  },
  {
    displayName: "Mrbeast",
    userName: "mrbeast5000000",
    id: 3
  },
]

export default function Index() {
  return (
    <>
      {contacts.map(contact => (
        <ContactDisplay contact={contact} key={contact.id} />
      ))}
    </>
  );
}