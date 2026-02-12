import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Image,
} from '@react-pdf/renderer';
import { type TemplatePDFProps } from '@/features/templates/types';
import { type TemplateColors } from '@/features/templates/types';
import { getTemplate } from '@/features/templates/registry';

// Colores por defecto
const defaultColors: TemplateColors = {
  primary: '#2563eb',
  secondary: '#64748b',
  text: '#1e293b',
  background: '#ffffff',
  accent: '#3b82f6',
};

// Función para crear estilos dinámicos basados en colores
const createStyles = (colors: TemplateColors) => StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: 'Helvetica',
    backgroundColor: colors.background,
  },
  header: {
    marginBottom: 20,
    borderBottom: `3pt solid ${colors.primary}`,
    paddingBottom: 15,
    flexDirection: 'row',
    gap: 15,
  },
  headerContent: {
    flex: 1,
  },
  profilePhoto: {
    width: 70,
    height: 70,
    borderRadius: 35,
    objectFit: 'cover',
    border: `2pt solid ${colors.primary}`,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: colors.secondary,
    marginBottom: 8,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    fontSize: 9,
    color: colors.secondary,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.6,
    color: colors.text,
    textAlign: 'justify',
  },
  experienceItem: {
    marginBottom: 12,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
  company: {
    fontSize: 11,
    color: colors.secondary,
    marginBottom: 2,
  },
  dateRange: {
    fontSize: 9,
    color: colors.secondary,
  },
  description: {
    fontSize: 10,
    lineHeight: 1.5,
    color: colors.text,
    marginTop: 4,
  },
  achievements: {
    marginTop: 4,
  },
  achievement: {
    fontSize: 10,
    color: colors.text,
    marginBottom: 2,
    paddingLeft: 10,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillTag: {
    backgroundColor: `${colors.primary}15`,
    color: colors.text,
    padding: '4 8',
    borderRadius: 4,
    fontSize: 9,
    border: `1pt solid ${colors.primary}`,
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
});

export const ModernProfessionalPDF = ({ data, customColors }: TemplatePDFProps) => {
  const { personalInfo, summary, experience, education, skills, languages, certifications } = data;

  // Usar colores personalizados o los de la plantilla
  const template = getTemplate('modern-professional');
  const colors = customColors || template.config.colors;
  const styles = createStyles(colors);

  const formatDateRange = (start: string, end?: string, isCurrent?: boolean) => {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
    };

    const startFormatted = formatDate(start);
    const endFormatted = end && !isCurrent ? formatDate(end) : 'Presente';
    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {personalInfo.photo && (
            <Image src={personalInfo.photo} style={styles.profilePhoto} />
          )}
          <View style={styles.headerContent}>
            <Text style={styles.name}>
              {personalInfo.firstName} {personalInfo.lastName}
            </Text>
            {personalInfo.title && <Text style={styles.title}>{personalInfo.title}</Text>}
            <View style={styles.contactInfo}>
              {personalInfo.email && <Text style={styles.contactItem}>{personalInfo.email}</Text>}
              {personalInfo.phone && <Text style={styles.contactItem}>{personalInfo.phone}</Text>}
              {personalInfo.location && <Text style={styles.contactItem}>{personalInfo.location}</Text>}
              {personalInfo.linkedin && <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>}
            </View>
          </View>
        </View>

        {/* Summary */}
        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resumen Profesional</Text>
            <Text style={styles.summary}>{summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experiencia Laboral</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <View style={styles.jobHeader}>
                  <View>
                    <Text style={styles.jobTitle}>{exp.position}</Text>
                    <Text style={styles.company}>{exp.company}</Text>
                  </View>
                  <Text style={styles.dateRange}>
                    {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                  </Text>
                </View>
                <Text style={styles.description}>{exp.description}</Text>
                {exp.achievements && exp.achievements.length > 0 && (
                  <View style={styles.achievements}>
                    {exp.achievements.map((achievement, idx) => (
                      <Text key={idx} style={styles.achievement}>
                        • {achievement}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Educación</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.experienceItem}>
                <View style={styles.jobHeader}>
                  <View>
                    <Text style={styles.jobTitle}>
                      {edu.degree} en {edu.field}
                    </Text>
                    <Text style={styles.company}>{edu.institution}</Text>
                  </View>
                  <Text style={styles.dateRange}>
                    {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                  </Text>
                </View>
                {edu.grade && <Text style={styles.description}>Calificación: {edu.grade}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Skills & Languages - Two columns */}
        <View style={styles.twoColumn}>
          {/* Skills */}
          {skills.length > 0 && (
            <View style={[styles.section, styles.column]}>
              <Text style={styles.sectionTitle}>Habilidades</Text>
              <View style={styles.skillsContainer}>
                {skills.map((skill) => (
                  <View key={skill.id} style={styles.skillTag}>
                    <Text>{skill.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <View style={[styles.section, styles.column]}>
              <Text style={styles.sectionTitle}>Idiomas</Text>
              {languages.map((lang) => (
                <Text key={lang.id} style={styles.description}>
                  {lang.name} - {lang.level}
                </Text>
              ))}
            </View>
          )}
        </View>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certificaciones</Text>
            {certifications.map((cert) => (
              <View key={cert.id} style={styles.experienceItem}>
                <Text style={styles.jobTitle}>{cert.name}</Text>
                <Text style={styles.company}>
                  {cert.issuer} - {new Date(cert.date).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};
