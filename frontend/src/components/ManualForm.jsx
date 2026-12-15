import { useState } from "react";
import ActionButton from "./ActionButton";
import StatusMessage from "./StatusMessage";

function ManualForm({
    selectedVehicle,
    editingManual,
    onSaveManual,
    onCancel,
    isSaving
}) {
    const [manualType, setManualType] = useState(
        editingManual ? editingManual.manualType : "Owner's Manual"
    );

    const [url, setUrl] = useState(
        editingManual ? editingManual.url : ""
    );

    const [formError, setFormError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (isSaving) {
            return;
        }

        setFormError("");

        const manualUrl = url.trim();

        if (
            !manualUrl.startsWith("https://") &&
            !manualUrl.startsWith("http://")
        ) {
            setFormError("Please enter a valid manual URL.");
            return;
        }

        const manual = {
            manualType: manualType,
            url: manualUrl,
            vehicle: {
                id: selectedVehicle.id
            }
        };

        onSaveManual(manual)
            .then(() => {
                setManualType("Owner's Manual");
                setUrl("");
            })
            .catch((error) => {
                setFormError(error.message);
            });
    }

    return (
        <section className="vehicle-form">
            <h2>{editingManual ? "Edit Manual" : "Add Manual"}</h2>

            <StatusMessage message={formError} type="error" />

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="manualType">Manual Type:</label>

                    <select
                        id="manualType"
                        value={manualType}
                        onChange={(event) =>
                            setManualType(event.target.value)
                        }
                        disabled={isSaving}
                        required
                    >
                        <option value="Owner's Manual">
                            Owner's Manual
                        </option>

                        <option value="Service Manual">
                            Service Manual
                        </option>
                    </select>
                </div>

                <div>
                    <label htmlFor="manualUrl">Manual URL:</label>

                    <input
                        id="manualUrl"
                        type="url"
                        value={url}
                        onChange={(event) =>
                            setUrl(event.target.value)
                        }
                        disabled={isSaving}
                        required
                    />
                </div>

                <ActionButton type="submit" disabled={isSaving}>
                    {isSaving
                        ? "Saving Manual..."
                        : editingManual
                            ? "Update Manual"
                            : "Add Manual"}
                </ActionButton>

                {editingManual && (
                    <ActionButton
                        type="button"
                        onClick={onCancel}
                        disabled={isSaving}
                    >
                        Cancel
                    </ActionButton>
                )}
            </form>
        </section>
    );
}

export default ManualForm;