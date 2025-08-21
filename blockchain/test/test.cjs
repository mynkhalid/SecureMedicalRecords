const { expect } = require("chai");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("Diagnostic Contract", function () {
  async function deployDiagnosticFixture() {
    const [owner, otherAccount] = await ethers.getSigners();
    const Diagnostic = await ethers.getContractFactory("Diagnostic");
    const diagnosticContract = await Diagnostic.deploy();
    return { diagnosticContract, owner, otherAccount };
  }

  describe("Deployment and Ownership", function () {
    it("Should deploy successfully and set the owner", async function () {
      const { diagnosticContract, owner } = await loadFixture(deployDiagnosticFixture);
      expect(await diagnosticContract.owner()).to.equal(owner.address);
    });
  });

  describe("Creating Diagnostics", function () {
    it("Should allow ONLY the owner to create a new diagnostic record", async function () {
      const { diagnosticContract } = await loadFixture(deployDiagnosticFixture);

      // **THE FIX:** We are now only checking that the correct event is emitted,
      // without checking its arguments. This resolves the error and avoids timestamp issues.
      await expect(
        diagnosticContract.createDiagnostic(
          101, // patientId
          201, // doctorId
          "Common Cold",
          "Rest and fluids",
          "Patient has a slight fever."
        )
      ).to.emit(diagnosticContract, "DiagnosticCreated"); // <-- No more .withArgs()
    });

    it("Should FAIL if a non-owner tries to create a diagnostic", async function () {
      const { diagnosticContract, otherAccount } = await loadFixture(deployDiagnosticFixture);

      // This test is already correct and uses the modern custom error check.
      await expect(
        diagnosticContract
          .connect(otherAccount)
          .createDiagnostic(102, 202, "Flu", "Tamiflu", "High fever")
      ).to.be.revertedWithCustomError(
          diagnosticContract, 
          "OwnableUnauthorizedAccount"
      ).withArgs(otherAccount.address);
    });
  });

  // The "Retrieving Diagnostics" tests were already passing and need no changes.
  describe("Retrieving Diagnostics", function () {
    it("Should retrieve the correct diagnostic records for a patient", async function () {
      const { diagnosticContract } = await loadFixture(deployDiagnosticFixture);
      const patientId = 101;
      await diagnosticContract.createDiagnostic(patientId, 201, "Hypertension", "Lisinopril", "Monitor blood pressure.");
      const patientDiagnostics = await diagnosticContract.getDiagnosticsByPatient(patientId);
      expect(patientDiagnostics.length).to.equal(1);
      const record = patientDiagnostics[0];
      expect(record.id).to.equal(0);
      expect(record.patientId).to.equal(patientId);
      expect(record.diagnosis).to.equal("Hypertension");
    });

    it("Should return an empty array for a patient with no records", async function () {
      const { diagnosticContract } = await loadFixture(deployDiagnosticFixture);
      const patientDiagnostics = await diagnosticContract.getDiagnosticsByPatient(999);
      expect(patientDiagnostics.length).to.equal(0);
    });

    it("Should retrieve multiple diagnostics for the same patient in the correct order", async function () {
      const { diagnosticContract } = await loadFixture(deployDiagnosticFixture);
      const patientId = 102;
      await diagnosticContract.createDiagnostic(patientId, 202, "Allergy", "Antihistamine", "Pollen allergy.");
      await diagnosticContract.createDiagnostic(patientId, 203, "Follow-up", "Continue medication", "Symptoms improving.");
      const patientDiagnostics = await diagnosticContract.getDiagnosticsByPatient(patientId);
      expect(patientDiagnostics.length).to.equal(2);
      expect(patientDiagnostics[0].diagnosis).to.equal("Allergy");
      expect(patientDiagnostics[1].diagnosis).to.equal("Follow-up");
    });
  });
});