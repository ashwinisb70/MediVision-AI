const CONTENT = {
  privacy: {
    title: "Privacy",
    sections: [
      ["What we process", "When you run an analysis, the symptoms you select are sent to the MediVision AI analysis service to generate a prediction. They are not stored by that service."],
      ["What stays on your device", "Your account details, preferences and any analyses you choose to save are stored in this browser or desktop app. Clearing your browser data removes them."],
      ["Your control", "You can export your history, clear it, or delete your account at any time from Settings."],
    ],
  },
  terms: {
    title: "Terms",
    sections: [
      ["Informational use only", "MediVision AI provides AI-generated insights for informational purposes. It is not a medical diagnosis and does not replace advice from a qualified healthcare professional."],
      ["Emergencies", "Do not use MediVision AI for emergencies. If you have severe symptoms, contact your local emergency number."],
      ["Accuracy", "Predictions come from a machine-learning model trained on a fixed dataset and may be wrong or incomplete."],
    ],
  },
};

function Legal({ kind }) {
  const page = CONTENT[kind];
  return (
    <section className="container-page max-w-3xl py-14 sm:py-20">
      <h1 className="text-[34px] font-extrabold sm:text-[44px]">{page.title}</h1>
      <div className="mt-8 space-y-4">
        {page.sections.map(([heading, text]) => (
          <div key={heading} className="card p-6">
            <h2 className="text-base font-bold">{heading}</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Legal;
