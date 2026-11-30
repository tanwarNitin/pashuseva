import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { SOSCreationModal } from "@/components/farmer/sos-creation-modal";
import { en as dict } from "@/i18n/dictionaries/en";
import { createRequestAction } from "@/actions/request.actions";

// Mock server action
vi.mock("@/actions/request.actions", () => ({
  createRequestAction: vi.fn(),
}));

// Mock router
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush, refresh: vi.fn() }),
}));

// Mock translation
vi.mock("@/i18n/client", () => ({
  useTranslation: () => dict,
}));

describe("SOSCreationModal Quick-Tap Flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("opens Animal sheet with 5 options on trigger tap", async () => {
    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
      />
    );

    // Verify 5 animal options are present
    expect(screen.getByText("गाय")).toBeTruthy();
    expect(screen.getByText("Cow")).toBeTruthy();

    expect(screen.getByText("भैंस")).toBeTruthy();
    expect(screen.getByText("Buffalo")).toBeTruthy();

    expect(screen.getByText("बकरी")).toBeTruthy();
    expect(screen.getByText("Goat")).toBeTruthy();

    expect(screen.getByText("भेड़")).toBeTruthy();
    expect(screen.getByText("Sheep")).toBeTruthy();

    expect(screen.getByText("अन्य")).toBeTruthy();
    expect(screen.getByText("Other")).toBeTruthy();
  });

  it("advances to Problem sheet when Cow is tapped, showing 7 problem options", async () => {
    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
      />
    );

    // Tap Cow
    fireEvent.click(screen.getByText("Cow"));

    // Verify Problem sheet title & subtitle
    await waitFor(() => {
      expect(screen.getByText("गाय (Cow)")).toBeTruthy();
    });

    // Verify 7 problem options
    expect(screen.getByText("ब्याना / प्रसव")).toBeTruthy();
    expect(screen.getByText("Calving")).toBeTruthy();

    expect(screen.getByText("चोट / घाव")).toBeTruthy();
    expect(screen.getByText("Injury")).toBeTruthy();

    expect(screen.getByText("बुखार")).toBeTruthy();
    expect(screen.getByText("Fever")).toBeTruthy();

    expect(screen.getByText("अफारा / पेट फूलना")).toBeTruthy();
    expect(screen.getByText("Bloat")).toBeTruthy();

    expect(screen.getByText("चारा नहीं खा रहा")).toBeTruthy();
    expect(screen.getByText("Not eating")).toBeTruthy();

    expect(screen.getByText("दूध बंद होना")).toBeTruthy();
    expect(screen.getByText("Milk stopped")).toBeTruthy();

    expect(screen.getByText("अन्य")).toBeTruthy();
    expect(screen.getByText("Other")).toBeTruthy();

    // No request should be dispatched yet
    expect(createRequestAction).not.toHaveBeenCalled();
  });

  it("returns to Animal sheet with animal still selected when Back is tapped", async () => {
    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
      />
    );

    // Pick Cow
    fireEvent.click(screen.getByText("Cow"));

    // Back to animal sheet
    const backBtn = screen.getByLabelText(dict.sosQuick?.back || "Back to animal selection");
    fireEvent.click(backBtn);

    // Verify we are back on Animal sheet
    expect(screen.getByText("Cow")).toBeTruthy();
    expect(screen.getByText("Buffalo")).toBeTruthy();

    // Check that Cow button has active/selected styling (ring-red-600)
    const cowBtn = screen.getByText("Cow").closest("button");
    expect(cowBtn?.className).toContain("border-red-600");
  });

  it("dispatches request with animalType=cow and problem=fever when Fever is picked", async () => {
    (createRequestAction as any).mockResolvedValue({
      ok: true,
      data: { requestId: "req-12345" },
    });

    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
      />
    );

    // Tap Cow
    fireEvent.click(screen.getByText("Cow"));

    // Tap Fever
    fireEvent.click(screen.getByText("Fever"));

    await waitFor(() => {
      expect(createRequestAction).toHaveBeenCalled();
    });

    const formData = (createRequestAction as any).mock.calls[0][0] as FormData;
    expect(formData.get("farmerId")).toBe("a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11");
    expect(formData.get("kind")).toBe("SOS");
    expect(formData.get("animalType")).toBe("cow");
    expect(formData.get("problem")).toBe("fever");
    expect(formData.get("conditionSummary")).toBe("cow - fever");

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/en/requests/req-12345");
    });
  });

  it("dispatches request with problem=other when Other problem is picked", async () => {
    (createRequestAction as any).mockResolvedValue({
      ok: true,
      data: { requestId: "req-other-prob" },
    });

    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
      />
    );

    // Tap Buffalo
    fireEvent.click(screen.getByText("Buffalo"));

    // Tap Other problem
    fireEvent.click(screen.getByText("Other"));

    await waitFor(() => {
      expect(createRequestAction).toHaveBeenCalled();
    });

    const formData = (createRequestAction as any).mock.calls[0][0] as FormData;
    expect(formData.get("animalType")).toBe("buffalo");
    expect(formData.get("problem")).toBe("other");
    expect(formData.get("conditionSummary")).toBe("buffalo - other");
  });

  it("dispatches request with animalType=other when Other animal is picked", async () => {
    (createRequestAction as any).mockResolvedValue({
      ok: true,
      data: { requestId: "req-other-animal" },
    });

    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
      />
    );

    // Tap Other animal
    fireEvent.click(screen.getByText("Other"));

    // Tap Bloat problem
    fireEvent.click(screen.getByText("Bloat"));

    await waitFor(() => {
      expect(createRequestAction).toHaveBeenCalled();
    });

    const formData = (createRequestAction as any).mock.calls[0][0] as FormData;
    expect(formData.get("animalType")).toBe("other");
    expect(formData.get("problem")).toBe("bloat");
  });

  it("closes without dispatching when Close button is tapped", async () => {
    const onOpenChange = vi.fn();

    render(
      <SOSCreationModal
        farmerId="a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
        latitude="28.6139"
        longitude="77.2090"
        locale="en"
        open={true}
        onOpenChange={onOpenChange}
      />
    );

    // Click Close (X)
    const closeBtn = screen.getByLabelText("Close");
    fireEvent.click(closeBtn);

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(createRequestAction).not.toHaveBeenCalled();
  });
});
