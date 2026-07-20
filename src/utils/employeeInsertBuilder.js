import { EMPLOYEE_DEFAULTS } from "./employeeDefaults";

const toNumOrNull = (v) => (v === "" || v === undefined || v === null ? null : Number(v));

export const buildEmployeeInsertPayload = (values, currentUser) => {
    const createdBy = currentUser || EMPLOYEE_DEFAULTS.CREATED_BY;

    return {
        ActionType: 1,

        p_hedServiceNo: values.serviceNo || "",
        p_hedEpfNo: values.epfNo || "",
        p_hedEtfNo: values.etfNo || "",
        p_hedTitle: values.title || EMPLOYEE_DEFAULTS.TITLE,
        p_hedFirstName: values.firstName || "",
        p_hedMiddleName: values.middleName || "",
        p_hedLastName: values.lastName || "",
        p_hedInitials: values.initials || "",
        p_hedReportName: values.reportName || "",
        p_hedGender: values.gender || "",
        p_hedDateOfBirth: values.dateOfBirth || "",
        p_hedNicNo: values.nicNo || "",
        p_hedPassportNo: values.passportNo || "",
        p_hedMaritalStatus: values.maritalStatus || "",
        p_hedReligion: values.religion || "",
        p_hedNationality: values.nationality || String(EMPLOYEE_DEFAULTS.NATIONALITY_ID),
        p_hedBloodGroup: values.bloodGroup ? String(values.bloodGroup) : String(EMPLOYEE_DEFAULTS.BLOOD_GROUP_ID),

        p_hedMobileNo: values.mobileNo || "",
        p_hedHomeNo: values.homeNo || "",
        p_hedOfficeNo: values.officeNo || "",

        p_hedPersonalEmail: values.personalEmail || "",
        p_hedCompanyEmail: values.companyEmail || "",

        p_hedDepartmentId: toNumOrNull(values.departmentId),
        p_hedLocationId: toNumOrNull(values.locationId),
        p_hedDesignationId: toNumOrNull(values.designationId),
        p_hedGradeId: toNumOrNull(values.gradeId),
        p_hedEmploymentCategoryId: toNumOrNull(values.employmentCategoryId),
        p_hedShiftId: toNumOrNull(values.shiftId),

        p_hedDateOfJoining: values.dateOfJoining || "",
        p_hedConfirmationDate: values.confirmationDate || "",
        p_hedNoticePeriodDays: toNumOrNull(values.noticePeriodDays),

        p_hedReportingEmployeeId: toNumOrNull(values.reportingEmployeeId),

        p_hedIsSystemUser: EMPLOYEE_DEFAULTS.IS_SYSTEM_USER,
        p_hedCreatedBy: createdBy,
        p_hedIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
        p_hedRemarks: values.remarks || "",

        p_hedGroup: values.group || "",
        p_hedTotalExperiance: values.totalExperience || "",
        p_hedCostCenter: values.costCenter || "",

        // ---- Permanent address only. Current address will be sent separately. ---
        p_heaAddressType: EMPLOYEE_DEFAULTS.PERMANENT_ADDRESS_TYPE,
        p_heaAddressLine1: values.permanentAddressLine1 || "",
        p_heaAddressLine2: values.permanentAddressLine2 || "",
        p_heaAddressLine3: values.permanentAddressLine3 || "",
        p_heaCity: values.permanentAddressCity || "",

        p_heaDistrictId: EMPLOYEE_DEFAULTS.DISTRICT_ID,
        p_heaProvinceId: EMPLOYEE_DEFAULTS.PROVINCE_ID,
        p_heaCountryId: EMPLOYEE_DEFAULTS.COUNTRY_ID,
        p_heaPostalCode: values.postalCode || "",

        p_heaIsPrimary: true,
        p_heaCreatedBy: createdBy,
        p_heaIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
        p_heaRemarks: "",

        // --- Bank. Account name is not in the Excel, so it's hardcoded ---
        p_hebBankId: toNumOrNull(values.bankId),
        p_hebBranchId: toNumOrNull(values.branchId),
        p_hebAccountName: EMPLOYEE_DEFAULTS.ACCOUNT_NAME,
        p_hebAccountNumber: values.accountNumber || "",
        p_hebAccountType: EMPLOYEE_DEFAULTS.ACCOUNT_TYPE,
        p_hebIsPrimary: true,
        p_hebCreatedBy: createdBy,
        p_hebIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
        p_hebRemarks: "",

        // --- Emergency Contact ---
        p_hecContactName: values.altContactName || "",
        p_hecContactNumber: values.altContactNumber || "",
        p_hecRelationship: values.altContactRelationship || "",
        p_hecContactType: "Emergency",
        p_hecAddress: values.permanentAddressLine1 || "",
        p_hecCreatedBy: createdBy,
        p_hecIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
        p_hecRemarks: "",

        // --- One qualification as required by the endpoint. Non-Technical is inserted --
        p_heqQualificationTypeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.NON_TECHNICAL,
        p_heqQualificationName: values.nonTechnicalQualification || "",
        p_heqFieldOfStudy: "",
        p_heqInstitute: "",
        p_heqCountry: EMPLOYEE_DEFAULTS.QUALIFICATION_COUNTRY,
        p_heqStartDate: null,
        p_heqCompletedDate: null,
        p_heqResult: "",
        p_heqGrade: "",
        p_heqGPA: "",
        p_heqCertificateNo: "",
        p_heqAttachment: "",
        p_heqIsHighest: true,
        p_heqCreatedBy: createdBy,
        p_heqIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
        p_heqRemarks: "",
    }
}

/**
 * Query params for EMP/AddEmployeeAddress (Current Address)
 */
export const buildCurrentAddressPayload = (employeeId, values, currentUser) => {
    const createdBy = currentUser || EMPLOYEE_DEFAULTS.CREATED_BY;

    return {
        p_heaEmployeeId: employeeId,
        p_heaCreatedBy: createdBy,
        p_isActive: "A",
        p_remarks: "",
        p_heaAddressType: EMPLOYEE_DEFAULTS.CURRENT_ADDRESS_TYPE,
        p_heaAddressLine1: values.currentAddressLine1 || "",
        p_heaAddressLine2: values.currentAddressLine2 || "",
        p_heaAddressLine3: values.currentAddressLine3 || "",
        p_heaCity: values.currentAddressCity || "",
    };
};

/**
 * Returns an array for Professional and Technical Qualifications.
 * Skips any that are blank. Non technical not included here since it went in with main AddEmployee
 */
export const buildQualificationPayloads = (employeeId, values, currentUser) => {
    const createdBy = currentUser || EMPLOYEE_DEFAULTS.CREATED_BY

    const entries = [
        {
            typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.PROFESSIONAL,
            name: values.professionalQualification,
        },
        {
            typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.TECHNICAL,
            name: values.technicalQualification,
        },
    ];

    return entries
        .filter((e) => e.name && e.name.trim())
        .map((e) => ({
            p_hedEmployeeId: employeeId,
            p_heqQualificationTypeId: e.typeId,
            p_heqQualificationName: e.name.trim(),
            p_heqFieldOfStudy: "",
            p_heqInstitute: "",
            p_heqCountry: EMPLOYEE_DEFAULTS.QUALIFICATION_COUNTRY,
            p_heqStartDate: null,
            p_heqCompletedDate: null,
            p_heqResult: "",
            p_heqGrade: "",
            p_heqGPA: "",
            p_heqCertificateNo: "",
            p_heqAttachment: "",
            p_heqIsHighest: false,
            p_heqCreatedBy: createdBy,
            p_heqIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
            p_heqRemarks: "",
        }));
};

/**
 * Method to extract the employee Id after main AddEmployee
 */
export const getEmployeeId = (responseData) => {
    const resultSet = responseData?.ResultSet ?? responseData?.resultSet;
    if (!resultSet) return null;
    if (typeof resultSet === "number") return resultSet;

    return (
        resultSet.EmployeeId ?? resultSet.employeeId ?? 
        resultSet.HedEmployeeId ?? resultSet.HED_EMPLOYEE_ID ?? null
    )
}

/* Used for update - so all 3 qualification types will be sent */
export const buildAllQualificationPayloads = (employeeId, values, currentUser) => {
    const createdBy = currentUser || EMPLOYEE_DEFAULTS.CREATED_BY;

    const entries = [
        { typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.NON_TECHNICAL, name: values.nonTechnicalQualification },
        { typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.PROFESSIONAL, name: values.professionalQualification },
        { typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.TECHNICAL, name: values.technicalQualification },
    ];

    return entries
        .filter((e) => e.name && e.name.trim())
        .map((e) => ({
            p_hedEmployeeId: employeeId,
            p_heqQualificationTypeId: e.typeId,
            p_heqQualificationName: e.name.trim(),
            p_heqFieldOfStudy: "",
            p_heqInstitute: "",
            p_heqCountry: EMPLOYEE_DEFAULTS.QUALIFICATION_COUNTRY,
            p_heqStartDate: null,
            p_heqCompletedDate: null,
            p_heqResult: "",
            p_heqGrade: "",
            p_heqGPA: "",
            p_heqCertificateNo: "",
            p_heqAttachment: "",
            p_heqIsHighest: e.typeId === EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.NON_TECHNICAL,
            p_heqCreatedBy: createdBy,
            p_heqIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
            p_heqRemarks: "",
        }))
}

export const buildAddressInsertPayload = (employeeId, addressType, values, currentUser) => {
    const createdBy = currentUser || EMPLOYEE_DEFAULTS.CREATED_BY;
    const isPermanent = addressType === EMPLOYEE_DEFAULTS.PERMANENT_ADDRESS_TYPE;

    return {
        p_heaEmployeeId: employeeId,
        p_heaCreatedBy: createdBy,
        p_isActive: "A",
        p_remarks: "",
        p_heaAddressType: addressType,
        p_heaAddressLine1: (isPermanent ? values.permanentAddressLine1 : values.currentAddressLine1) || "",
        p_heaAddressLine2: (isPermanent ? values.permanentAddressLine2 : values.currentAddressLine2) || "",
        p_heaAddressLine3: (isPermanent ? values.permanentAddressLine3 : values.currentAddressLine3) || "",
        p_heaAddressCity: (isPermanent ? values.permanentAddressCity : values.currentAddressCity) || "",
    }
}

/*
    Update existing address
*/
export const buildAddressUpdatePayload = (addressId, addressType, values, currentUser) => {
    const isPermanent = addressType === EMPLOYEE_DEFAULTS.PERMANENT_ADDRESS_TYPE;

    return {
        p_heaAddressId: addressId,
        p_heaAddressType: addressType,
        p_heaAddressLine1: (isPermanent ? values.permanentAddressLine1 : values.currentAddressLine1) || "",
        p_heaAddressLine2: (isPermanent ? values.permanentAddressLine2 : values.currentAddressLine2) || "",
        p_heaAddressLine3: (isPermanent ? values.permanentAddressLine3 : values.currentAddressLine3) || "",
        p_heaAddressCity: (isPermanent ? values.permanentAddressCity : values.currentAddressCity) || "",
        p_heaPostalCode: values.postalCode || "",
        p_heaUpdatedBy: currentUser,
        p_heaIsActive: true,
    }
}

/**
 * Single qualification insert - used as a fallback on update when the
 * employee does not have an existing row of this qualification type yet
 */
export const buildQualificationInsertPayload = (employeeId, typeId, name, currentUser) => {
    const createdBy = currentUser || EMPLOYEE_DEFAULTS.CREATED_BY;

    return {
        p_hedEmployeeId: employeeId,
        p_heqQualificationTypeId: typeId,
        p_heqQualificationName: name.trim(),
        p_heqFieldOfStudy: "",
        p_heqInstitute: "",
        p_heqCountry: EMPLOYEE_DEFAULTS.QUALIFICATION_COUNTRY,
        p_heqStartDate: null,
        p_heqCompletedDate: null,
        p_heqResult: "",
        p_heqGrade: "",
        p_heqGPA: "",
        p_heqCertificateNo: "",
        p_heqAttachment: "",
        p_heqIsHighest: typeId === EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.NON_TECHNICAL,
        p_heqCreatedBy: createdBy,
        p_heqIsActive: EMPLOYEE_DEFAULTS.IS_ACTIVE,
        p_heqRemarks: "",
    }
}

/**
 * Update an existing qualification in place via primary key
 */
export const buildQualificationUpdatePayload = (qualificationId, typeId, name, currentUser) => {
    return {
        p_heqQualificationId: qualificationId,
        p_heqQualificationTypeId: typeId,
        p_heqQualificationName: name.trim(),
        p_heqUpdatedBy: currentUser,
        p_heqIsActive: true,
    }
}