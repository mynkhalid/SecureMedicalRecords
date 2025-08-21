// SPDX-License-Identifier: MIT
pragma solidity ^0.8.9;
import "@openzeppelin/contracts/access/Ownable.sol";

contract Diagnostic is Ownable {
    constructor() Ownable(msg.sender) {}

    struct DiagnosticInfo {
        uint id;
        uint patientId;
        uint doctorId;
        string diagnosis;
        string treatment;
        string notes;
        uint timestamp;
    }

    mapping(uint => uint[]) public diagnosticsByDoctor;
    mapping(uint => uint[]) public diagnosticsByPatient;
    DiagnosticInfo[] public allDiagnostics;

    event DiagnosticCreated(
        uint id,
        uint patientId,
        uint doctorId,
        uint timestamp
    );

    function createDiagnostic(
        uint _patientId,
        uint _doctorId,
        string memory _diagnosis,
        string memory _treatment,
        string memory _notes
    ) public onlyOwner {
        DiagnosticInfo memory newDiagnostic = DiagnosticInfo({
            id: allDiagnostics.length,
            patientId: _patientId,
            doctorId: _doctorId,
            diagnosis: _diagnosis,
            treatment: _treatment,
            notes: _notes,
            timestamp: block.timestamp
        });
        allDiagnostics.push(newDiagnostic);
        diagnosticsByDoctor[_doctorId].push(newDiagnostic.id);
        diagnosticsByPatient[_patientId].push(newDiagnostic.id);
        emit DiagnosticCreated(
            newDiagnostic.id,
            newDiagnostic.patientId,
            newDiagnostic.doctorId,
            newDiagnostic.timestamp
        );
    }

    /**
     * @dev Retrieves all diagnostic records for a given doctor.
     * @param _doctorId The ID of the doctor from your PostgreSQL database.
     * @return A memory array of DiagnosticInfo structs created by the doctor.
     */
    function getDiagnosticsByDoctor(uint _doctorId) public view returns (DiagnosticInfo[] memory) {
        uint[] memory diagnosticIds = diagnosticsByDoctor[_doctorId];
        DiagnosticInfo[] memory results = new DiagnosticInfo[](diagnosticIds.length);

        for (uint i = 0; i < diagnosticIds.length; i++) {
            results[i] = allDiagnostics[diagnosticIds[i]];
        }

        return results;
    }

    // This function is designed to handle cases where no records exist.
    // It will return an empty array instead of failing.
    function getDiagnosticsByPatient(uint _patientId) public view returns (DiagnosticInfo[] memory) {
    uint[] memory diagnosticIds = diagnosticsByPatient[_patientId];
    
    // Create the 'results' array with the correct length from the start.
    DiagnosticInfo[] memory results = new DiagnosticInfo[](diagnosticIds.length);

    // THE FIX: Use 'diagnosticIds.length' directly in the loop.
    for (uint i = 0; i < diagnosticIds.length; i++) {
        results[i] = allDiagnostics[diagnosticIds[i]];
    }

    return results;
    }

    
}